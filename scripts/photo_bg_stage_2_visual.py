import asyncio,json,subprocess,sys,time
from collections import defaultdict
from pathlib import Path
from urllib.request import urlopen
from PIL import Image,ImageDraw,ImageFont
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parents[1]
BASE="http://127.0.0.1:8765/"
REPORT=ROOT/"reports/photo-bg-stage-2"
SCREEN=REPORT/"screenshots/after"
SHEETS=REPORT/"contact-sheets"
COMPARE_KEY="aks_compare_selection_v1"
FAVORITES_KEY="aks.favorites.v1"
CATEGORY_PAGES=[
 ("Процессоры","rgw_page_processors.html","processors"),
 ("Видеокарты","rgw_page_gpus.html","gpus"),
 ("Материнские платы","rgw_page_motherboards.html","motherboards"),
 ("Оперативная память","rgw_page_ram.html","ram"),
 ("SSD","rgw_page_ssd.html","ssd"),
 ("HDD","rgw_page_hdd.html","hdd"),
 ("Блоки питания","rgw_page_power_supplies.html","power_supplies"),
 ("Корпуса","rgw_page_cases.html","cases"),
 ("Охлаждение","rgw_page_cooling.html","cooling"),
]

def refs(product):
 out=[]
 if isinstance(product.get("image"),str) and product["image"].strip():out.append(product["image"])
 if isinstance(product.get("images"),list):out.extend(x for x in product["images"] if isinstance(x,str) and x.strip())
 return list(dict.fromkeys(out))

def contact_sheets(products):
 SHEETS.mkdir(parents=True,exist_ok=True)
 for category,route,name in CATEGORY_PAGES:
  items=[]; owners=defaultdict(list)
  for product in products:
   if (product.get("categoryName") or product.get("category"))!=category:continue
   for rel in refs(product):
    owners[rel].append(product.get("id",""))
    if rel not in [entry[0] for entry in items]:items.append((rel,product))
  items.sort(key=lambda x:x[0])
  if not items:continue
  cols,cw,ch,tw,th=4,260,206,244,162
  sheet=Image.new("RGB",(cols*cw,((len(items)+cols-1)//cols)*ch),"#f5f7fb")
  draw=ImageDraw.Draw(sheet);font=ImageFont.load_default()
  for i,(rel,product) in enumerate(items):
   path=ROOT/rel
   if not path.is_file():raise RuntimeError("missing image "+rel)
   with Image.open(path) as src:
    im=src.convert("RGBA");im.thumbnail((tw,th),Image.Resampling.LANCZOS)
   preview=Image.new("RGBA",(tw,th),(245,247,251,255))
   preview.alpha_composite(im,((tw-im.width)//2,(th-im.height)//2))
   x=(i%cols)*cw;y=(i//cols)*ch
   sheet.paste(preview.convert("RGB"),(x+8,y+4))
   label=f"{','.join(owners[rel][:2])}  {Path(rel).parent.name}/{Path(rel).name}"
   draw.text((x+8,y+th+7),label[:58],fill="#263247",font=font)
  sheet.save(SHEETS/f"{name}.jpg","JPEG",quality=89,optimize=True)
  print(f"CONTACT {name}: {len(items)}")

async def main_browser():
 server=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 failures=[];checks=[]
 try:
  for _ in range(45):
   try:
    with urlopen(BASE,timeout=2):break
   except Exception:time.sleep(1)
  else:raise RuntimeError("preview server did not start")
  async with async_playwright() as p:
   browser=await p.chromium.launch(headless=True)
   async def broken(page,route,vp):
    bad=await page.evaluate("""() => [...document.images].filter(i=>i.getBoundingClientRect().width>0).filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.currentSrc||i.src)""")
    checks.append({"viewport":vp,"route":route,"visible_broken_images":bad})
    if bad:failures.append(route+" "+vp+" broken images="+str(len(bad)))
   async def screenshot(page,vp,name):
    await page.screenshot(path=str(SCREEN/vp/name),type="jpeg",quality=84,full_page=False)
   for vp,viewport in {"desktop":{"width":1366,"height":768},"mobile":{"width":390,"height":844}}.items():
    (SCREEN/vp).mkdir(parents=True,exist_ok=True)
    context=await browser.new_context(viewport=viewport,device_scale_factor=1)
    await context.add_init_script("localStorage.setItem("+json.dumps(COMPARE_KEY)+","+json.dumps(json.dumps({"ids":["gpu-001","gpu-002"],"category":"Видеокарты"},ensure_ascii=False))+");")
    page=await context.new_page()
    for _,route,_ in CATEGORY_PAGES:
     resp=await page.goto(BASE+route,wait_until="domcontentloaded",timeout=30000)
     await page.locator(".product-card").first.wait_for(state="visible",timeout=15000)
     await page.wait_for_timeout(250)
     if not resp or resp.status>=400:failures.append(route+" HTTP error")
     await screenshot(page,vp,route.replace(".html",".jpg"));await broken(page,route,vp)
    async def product_page(pid,filename,gallery=False):
     route="product.html?id="+pid
     resp=await page.goto(BASE+route,wait_until="domcontentloaded",timeout=30000)
     await page.locator("#productContent:not([hidden])").wait_for(state="visible",timeout=30000)
     await screenshot(page,vp,filename);await broken(page,route,vp)
     if gallery:
      try:
       await page.locator("#productVisual img[data-gallery-main]").click(timeout=10000)
       await page.locator("#productLightbox.is-open").wait_for(state="visible",timeout=10000)
       await page.wait_for_timeout(250)
       await screenshot(page,vp,filename.replace("product-detail-","product-gallery-"))
       checks.append({"viewport":vp,"route":route,"gallery_open":True})
      except Exception as e:failures.append("gallery "+pid+": "+type(e).__name__)
    await product_page("cases-003","product-detail.jpg",True)
    await product_page("ssd-007","product-detail-ssd-007.jpg")
    await product_page("ssd-001","product-detail-ssd-001.jpg")
    await product_page("cooling-011","product-detail-cooling-011.jpg")
    await product_page("cases-010","product-detail-cases-010.jpg",True)
    await product_page("ssd-007","product-detail-ssd-007.jpg",True)
    # Search suggestion for a product with no valid photo.
    await page.goto(BASE+"rgw_page_ssd.html",wait_until="domcontentloaded",timeout=30000)
    await page.locator("#siteSearchInput").wait_for(state="visible",timeout=15000)
    await page.locator("#siteSearchInput").fill("SSD 2,5 Lexar 512 GB")
    await page.locator(".site-search-result").first.wait_for(state="visible",timeout=15000)
    await screenshot(page,vp,"search-ssd-no-photo.jpg");await broken(page,"search: SSD 2,5 Lexar 512 GB",vp)
    # Favorites uses the same photo data as products.json.
    fav_context=await browser.new_context(viewport=viewport,device_scale_factor=1)
    await fav_context.add_init_script("localStorage.setItem("+json.dumps(FAVORITES_KEY)+","+json.dumps(json.dumps(["ssd-001"]))+");")
    fav_page=await fav_context.new_page()
    await fav_page.goto(BASE+"favorites.html",wait_until="domcontentloaded",timeout=30000)
    await fav_page.locator(".favorite-card").first.wait_for(state="visible",timeout=20000)
    await screenshot(fav_page,vp,"favorites-ssd-no-photo.jpg");await broken(fav_page,"favorites.html?ssd-001",vp)
    await fav_context.close()
    # Compare a blank-photo SSD with a real-photo SSD in one category.
    cmp_context=await browser.new_context(viewport=viewport,device_scale_factor=1)
    await cmp_context.add_init_script("localStorage.setItem("+json.dumps(COMPARE_KEY)+","+json.dumps(json.dumps({"ids":["ssd-001","ssd-002"],"category":"SSD"},ensure_ascii=False))+");")
    cmp_page=await cmp_context.new_page()
    await cmp_page.goto(BASE+"compare.html",wait_until="domcontentloaded",timeout=30000)
    await cmp_page.wait_for_function("document.querySelectorAll('.aks-compare-product-head').length>=2",timeout=20000)
    await screenshot(cmp_page,vp,"compare-ssd-no-photo.jpg");await broken(cmp_page,"compare.html?ssd-001",vp)
    count=await cmp_page.locator(".aks-compare-product-head").count()
    if count<2:failures.append("SSD comparison did not show two products")
    await cmp_context.close()
    # Open the SSD chooser in the PC builder.
    await page.goto(BASE+"rgw_page_components.html",wait_until="domcontentloaded",timeout=30000)
    await page.locator("#builderSteps .builder-row-button[aria-label='Добавить SSD']").click(timeout=15000)
    await page.locator(".builder-selector-card").first.wait_for(state="visible",timeout=15000)
    await screenshot(page,vp,"pc-builder-ssd-chooser.jpg");await broken(page,"builder SSD chooser",vp)
    checks.append({"viewport":vp,"route":"rgw_page_components.html","ssd_chooser_open":True})
    # Keep GPU comparison proof as the control category.
    await page.goto(BASE+"compare.html",wait_until="domcontentloaded",timeout=30000)
    await page.wait_for_function("document.querySelectorAll('.aks-compare-product-head').length>=2",timeout=15000)
    await screenshot(page,vp,"compare.jpg");await broken(page,"compare.html?gpu-001",vp)
    await context.close()
   await browser.close()
 finally:
  server.terminate()
  try:server.wait(timeout=5)
  except Exception:server.kill()
 print(json.dumps({"browser_checks":len(checks),"failures":failures},ensure_ascii=False))
 if failures:raise SystemExit("browser visual verification failed")

def main():
 products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
 contact_sheets(products)
 asyncio.run(main_browser())
if __name__=="__main__":main()
