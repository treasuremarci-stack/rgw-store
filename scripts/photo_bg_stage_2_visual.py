import asyncio, json, subprocess, sys, time
from collections import defaultdict
from pathlib import Path
from urllib.request import urlopen
from PIL import Image, ImageDraw, ImageFont
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
BASE = "http://127.0.0.1:8765/"
REPORT = ROOT / "reports/photo-bg-stage-2"
SCREEN = REPORT / "screenshots/after"
SHEETS = REPORT / "contact-sheets"
COMPARE_KEY = "aks_compare_selection_v1"
CATEGORY_PAGES = [
    ("Процессоры", "rgw_page_processors.html", "processors"),
    ("Видеокарты", "rgw_page_gpus.html", "gpus"),
    ("Материнские платы", "rgw_page_motherboards.html", "motherboards"),
    ("Оперативная память", "rgw_page_ram.html", "ram"),
    ("SSD", "rgw_page_ssd.html", "ssd"),
    ("HDD", "rgw_page_hdd.html", "hdd"),
    ("Блоки питания", "rgw_page_power_supplies.html", "power_supplies"),
    ("Корпуса", "rgw_page_cases.html", "cases"),
    ("Охлаждение", "rgw_page_cooling.html", "cooling"),
]
TARGET = {x[0] for x in CATEGORY_PAGES}
VIEWPORTS = {"desktop": {"width": 1366, "height": 768}, "mobile": {"width": 390, "height": 844}}

def refs(p):
    out=[]
    if isinstance(p.get("image"),str) and p["image"].strip(): out.append(p["image"])
    if isinstance(p.get("images"),list): out.extend(x for x in p["images"] if isinstance(x,str) and x.strip())
    return list(dict.fromkeys(out))

def make_sheets(products):
    SHEETS.mkdir(parents=True,exist_ok=True)
    for category, route, name in CATEGORY_PAGES:
        category_products=[p for p in products if (p.get("categoryName") or p.get("category"))==category]
        entries=[]
        owners=defaultdict(list)
        for p in category_products:
            for r in refs(p):
                owners[r].append(p.get("id",""))
                if r not in [e[0] for e in entries]: entries.append((r,p))
        entries.sort(key=lambda x:x[0])
        if not entries: continue
        cols, cw, ch, tw, th=4,260,206,244,162
        rows=(len(entries)+cols-1)//cols
        sheet=Image.new("RGB",(cols*cw,rows*ch),"#f5f7fb")
        draw=ImageDraw.Draw(sheet); font=ImageFont.load_default()
        for i,(rel,p) in enumerate(entries):
            path=ROOT/rel
            if not path.is_file(): raise RuntimeError("missing referenced image: "+rel)
            with Image.open(path) as original:
                im=original.convert("RGBA")
                im.thumbnail((tw,th),Image.Resampling.LANCZOS)
            preview=Image.new("RGBA",(tw,th),(245,247,251,255))
            preview.alpha_composite(im,((tw-im.width)//2,(th-im.height)//2))
            x=(i%cols)*cw; y=(i//cols)*ch
            sheet.paste(preview.convert("RGB"),(x+8,y+4))
            draw.text((x+8,y+th+7),f"{','.join(owners[rel][:2])}  {Path(rel).parent.name}/{Path(rel).name}"[:58],fill="#263247",font=font)
        sheet.save(SHEETS/f"{name}.jpg","JPEG",quality=89,optimize=True)
        print(f"CONTACT {name}: {len(entries)}")

async def run_browser():
    server=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    failures=[];checks=[]
    try:
        for _ in range(45):
            try:
                with urlopen(BASE,timeout=2): break
            except Exception: time.sleep(1)
        else: raise RuntimeError("local web server did not start")
        async with async_playwright() as p:
            browser=await p.chromium.launch(headless=True)
            for viewport_name,viewport in VIEWPORTS.items():
                (SCREEN/viewport_name).mkdir(parents=True,exist_ok=True)
                context=await browser.new_context(viewport=viewport,device_scale_factor=1)
                await context.add_init_script(
                    "localStorage.setItem("+json.dumps(COMPARE_KEY)+","+json.dumps(json.dumps({"ids":["gpu-001","gpu-002"],"category":"Видеокарты"},ensure_ascii=False))+");"
                )
                page=await context.new_page()
                async def visit(route,filename,marker=None,check_broken=True):
                    response=await page.goto(BASE+route,wait_until="domcontentloaded",timeout=30000)
                    await page.wait_for_timeout(1000)
                    if marker: await page.locator(marker).first.wait_for(state="visible",timeout=15000)
                    if response is None or response.status>=400: failures.append(f"{route}: HTTP {getattr(response,'status','none')}")
                    await page.screenshot(path=str(SCREEN/viewport_name/filename),type="jpeg",quality=84,full_page=False)
                    broken=[]
                    if check_broken:
                        broken=await page.evaluate("""() => [...document.images].filter(i=>i.getBoundingClientRect().width>0).filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.currentSrc||i.src)""")
                        if broken: failures.append(f"{route}: {len(broken)} visible broken image(s)")
                    checks.append({"viewport":viewport_name,"route":route,"visible_broken_images":broken})
                for _,route,_ in CATEGORY_PAGES:
                    await visit(route,route.replace(".html",".jpg"),".product-card")
                await visit("product.html?id=cases-003","product-detail.jpg","#productVisual img[data-gallery-main]")
                try:
                    await page.locator("#productVisual img[data-gallery-main]").click(timeout=6000)
                    await page.locator("#productLightbox.is-open").wait_for(state="visible",timeout=6000)
                    await page.wait_for_timeout(350)
                    await page.screenshot(path=str(SCREEN/viewport_name/"product-gallery.jpg"),type="jpeg",quality=84,full_page=False)
                    checks.append({"viewport":viewport_name,"route":"product.html?id=cases-003","gallery_open":True})
                except Exception as e: failures.append("gallery cases-003 did not open: "+type(e).__name__)
                await visit("product.html?id=ssd-007","product-detail-ssd-007.jpg","#productVisual img[data-gallery-main]")
                for product_id in ["ssd-001","cooling-011"]:
                    await visit("product.html?id="+product_id,"product-detail-"+product_id+".jpg")
                for product_id,filename in [("cases-010","product-gallery-cases-010.jpg"),("ssd-007","product-gallery-ssd-007.jpg")]:
                    await page.goto(BASE+"product.html?id="+product_id,wait_until="domcontentloaded",timeout=30000)
                    await page.wait_for_timeout(900)
                    try:
                        await page.locator("#productVisual img[data-gallery-main]").click(timeout=6000)
                        await page.locator("#productLightbox.is-open").wait_for(state="visible",timeout=6000)
                        await page.wait_for_timeout(300)
                        await page.screenshot(path=str(SCREEN/viewport_name/filename),type="jpeg",quality=84,full_page=False)
                        checks.append({"viewport":viewport_name,"route":"product.html?id="+product_id,"gallery_open":True})
                    except Exception as e: failures.append("gallery "+product_id+" did not open: "+type(e).__name__)
                await page.goto(BASE+"rgw_page_components.html",wait_until="domcontentloaded",timeout=30000)
                await page.wait_for_selector("#builderSteps .builder-row-button",timeout=15000)
                await page.locator("#builderSteps .builder-row-button").first.click()
                await page.locator(".builder-selector-card").first.wait_for(state="visible",timeout=12000)
                await page.wait_for_timeout(350)
                await page.screenshot(path=str(SCREEN/viewport_name/"pc-builder.jpg"),type="jpeg",quality=84,full_page=False)
                checks.append({"viewport":viewport_name,"route":"rgw_page_components.html","component_chooser_open":True})
                await page.goto(BASE+"compare.html",wait_until="domcontentloaded",timeout=30000)
                await page.wait_for_timeout(1000)
                try: await page.wait_for_function("document.querySelectorAll('.aks-compare-product-image img').length>=2",timeout=15000)
                except Exception: pass
                count=await page.locator(".aks-compare-product-image img").count()
                await page.screenshot(path=str(SCREEN/viewport_name/"compare.jpg"),type="jpeg",quality=84,full_page=False)
                checks.append({"viewport":viewport_name,"route":"compare.html","comparison_products":count})
                if count<2: failures.append(f"compare: expected 2 products, got {count}")
                await context.close()
            await browser.close()
    finally:
        server.terminate()
        try: server.wait(timeout=5)
        except Exception: server.kill()
    print(json.dumps({"browser_checks":len(checks),"failures":failures,"checks":checks},ensure_ascii=False,indent=2))
    if failures: raise SystemExit("browser visual verification failed")
    return checks

def main():
    products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
    make_sheets(products)
    asyncio.run(run_browser())
if __name__=="__main__": main()
