import asyncio, json, math, os, re, socket, subprocess, sys, time
from collections import defaultdict
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parents[1]
REPORT=ROOT/"reports/photo-scale-stage-2"
BASE_URL="http://127.0.0.1:8765/"
SOURCE_REF="origin/photo-bg-stage-2"
CATEGORIES=[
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
ALLOWED={x[0] for x in CATEGORIES}

def sh(*args,check=True,capture=False):
    return subprocess.run(args,cwd=ROOT,check=check,stdout=subprocess.PIPE if capture else None,stderr=subprocess.PIPE if capture else None)
def out(*args):
    return sh(*args,capture=True).stdout.decode("utf-8").strip()
def git_blob(ref,path):
    try:return out("git","rev-parse",f"{ref}:{path}")
    except subprocess.CalledProcessError:return None
def git_bytes(ref,path):
    try:return sh("git","show",f"{ref}:{path}",capture=True).stdout
    except subprocess.CalledProcessError:return None
def image_refs(p):
    vals=[]
    if isinstance(p.get("image"),str) and p["image"]: vals.append(p["image"])
    vals.extend(x for x in (p.get("images") or []) if isinstance(x,str) and x)
    return list(dict.fromkeys(vals))
def fields(p):
    return {"image":p.get("image"),"images":p.get("images",[])}
def load_json_ref(ref,path):
    data=git_bytes(ref,path)
    if data is None: raise RuntimeError(f"Missing {ref}:{path}")
    return json.loads(data.decode("utf-8"))
def alpha_info(path):
    try:
        with Image.open(ROOT/path) as im:
            im.load()
            alpha="A" in im.getbands()
            bounds=None
            if alpha:
                ch=im.getchannel("A")
                bounds=ch.getbbox()
                alpha=ch.getextrema()[0] < 255
            return {"exists":True,"size":list(im.size),"alpha":bool(alpha),"bbox":list(bounds) if bounds else None}
    except Exception as e:
        return {"exists":False,"error":str(e)}
def chunks(items,size=12):
    groups=[];i=0
    while len(items)-i>15:
        groups.append(items[i:i+size]);i+=size
    if i<len(items):groups.append(items[i:])
    return groups
def ensure_photo_only(base,source,targets):
    bm={p["id"]:p for p in base}; sm={p["id"]:p for p in source}; bad=[]
    for p in targets:
        b=bm.get(p["id"]);s=sm.get(p["id"])
        if not b or not s: continue
        changed=[k for k in set(b)|set(s) if json.dumps(b.get(k),ensure_ascii=False,sort_keys=True)!=json.dumps(s.get(k),ensure_ascii=False,sort_keys=True)]
        nonphoto=[k for k in changed if k not in {"image","images"}]
        if nonphoto: bad.append({"id":p["id"],"fields":nonphoto})
    if bad: raise RuntimeError("Source has non-photo edits in target products: "+json.dumps(bad,ensure_ascii=False))
def import_batch(group,products,base,source,merge_base):
    current_by={p["id"]:p for p in products}; base_by={p["id"]:p for p in base}; source_by={p["id"]:p for p in source}
    touched=[]; conflicts=[]; field_updates=[]
    for target in group:
        ident=target["id"]; cur=current_by[ident]; b=base_by.get(ident); s=source_by.get(ident)
        if not b or not s: continue
        bf=fields(b); cf=fields(cur); sf=fields(s)
        if sf==bf: continue
        if cf==bf or cf==sf:
            if cf!=sf:
                cur["image"]=s.get("image")
                cur["images"]=s.get("images",[])
                field_updates.append(ident)
                touched.append("products.json")
        else:
            conflicts.append({"id":ident,"type":"photo_fields","preserved":"current"})
    # Copy only assets actively referenced by the source photo fields of this product batch.
    refs=[]
    for target in group:
        src=source_by.get(target["id"])
        if src:
            refs.extend((target["id"],p) for p in image_refs(src))
    refs=list(dict.fromkeys(refs))
    for ident,path in refs:
        source_sha=git_blob(SOURCE_REF,path)
        if not source_sha: 
            conflicts.append({"id":ident,"path":path,"type":"missing_source_asset"})
            continue
        base_sha=git_blob(merge_base,path); current_sha=git_blob("HEAD",path)
        if source_sha==base_sha or current_sha==source_sha: continue
        data=git_bytes(SOURCE_REF,path)
        if data is None: continue
        if current_sha is None or current_sha==base_sha:
            dst=ROOT/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data);touched.append(path);continue
        current_info=alpha_info(path)
        try:
            from io import BytesIO
            with Image.open(BytesIO(data)) as im:
                source_alpha=("A" in im.getbands()) and im.getchannel("A").getextrema()[0]<255
        except Exception:
            source_alpha=False
        if source_alpha and not current_info.get("alpha"):
            dst=ROOT/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data);touched.append(path)
        else:
            conflicts.append({"id":ident,"path":path,"type":"asset_conflict","preserved":"current"})
    if "products.json" in touched:
        (ROOT/"products.json").write_text(json.dumps(products,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return sorted(set(touched)),field_updates,conflicts
def make_contact_sheets(products,when):
    folder=REPORT/"contact-sheets"/when;folder.mkdir(parents=True,exist_ok=True)
    font=ImageFont.load_default()
    for cat,page,key in CATEGORIES:
        rows=[]
        for p in products:
            if (p.get("categoryName") or p.get("category"))!=cat: continue
            for path in image_refs(p):
                info=alpha_info(path)
                if info.get("exists"): rows.append((p["id"],p.get("name",""),path))
        for page_index,start in enumerate(range(0,len(rows),32),1):
            batch=rows[start:start+32];cols=4;tw,th=360,270
            sheet=Image.new("RGB",(cols*tw,math.ceil(len(batch)/cols)*th),(244,246,250))
            draw=ImageDraw.Draw(sheet)
            for i,(pid,name,path) in enumerate(batch):
                x=(i%cols)*tw;y=(i//cols)*th
                with Image.open(ROOT/path) as src:
                    src=src.convert("RGBA");src.thumbnail((tw-26,th-72),Image.Resampling.LANCZOS)
                    tile=Image.new("RGBA",(tw-26,th-72),(244,246,250,255))
                    tile.alpha_composite(src,((tile.width-src.width)//2,(tile.height-src.height)//2))
                    sheet.paste(tile.convert("RGB"),(x+13,y+8))
                draw.text((x+10,y+th-58),f"{pid}  {Path(path).name}",font=font,fill=(24,30,45))
                draw.text((x+10,y+th-40),name[:52],font=font,fill=(74,82,98))
                draw.text((x+10,y+th-22),path[:54],font=font,fill=(108,115,130))
            name=f"{key}-{page_index:02d}.jpg" if len(rows)>32 else f"{key}.jpg"
            sheet.save(folder/name,"JPEG",quality=82,optimize=True)
        print(f"CONTACT {when} {key}: {len(rows)}")
def viewport_context(browser,viewport):
    return browser.new_context(viewport=viewport,device_scale_factor=1)
async def load_catalog(page,path):
    await page.goto(BASE_URL+path,wait_until="domcontentloaded",timeout=45000)
    await page.locator("article.product-card").first.wait_for(timeout=30000)
    await page.evaluate("""async()=>{const a=[...document.querySelectorAll('.product-image img')];a.forEach(i=>i.loading='eager');await Promise.all(a.map(i=>i.decode().catch(()=>null)));}""")
    await page.wait_for_timeout(250)
async def capture_before(products):
    folder=REPORT/"screenshots"/"before";(folder/"desktop").mkdir(parents=True,exist_ok=True);(folder/"mobile").mkdir(parents=True,exist_ok=True)
    failures=[];checks=0;pages=[];details=[]
    server=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        for _ in range(40):
            try:
                with socket.create_connection(("127.0.0.1",8765),timeout=.5): break
            except OSError: time.sleep(.25)
        async with async_playwright() as p:
            browser=await p.chromium.launch()
            for cat,path,key in CATEGORIES:
                expected={x["id"] for x in products if (x.get("categoryName") or x.get("category"))==cat}
                for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                    context=await viewport_context(browser,viewport);page=await context.new_page();errors=[]
                    page.on("pageerror",lambda e,a=errors:a.append(str(e)))
                    await load_catalog(page,path)
                    ids=await page.locator("article.product-card").evaluate_all("(a)=>a.map(x=>x.dataset.productId).filter(Boolean)")
                    missing=sorted(expected-set(ids))
                    broken=await page.locator(".product-image img").evaluate_all("(a)=>a.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
                    if missing: failures.append({"page":path,"mode":mode,"missing_products":missing})
                    if broken: failures.append({"page":path,"mode":mode,"broken_images":broken})
                    if errors: failures.append({"page":path,"mode":mode,"page_errors":errors})
                    await page.screenshot(path=str(folder/mode/f"{key}.jpg"),type="jpeg",quality=78,full_page=True);checks+=1
                    if mode=="desktop": pages.append({"category":cat,"expected":len(expected),"rendered":len(ids),"missing":missing})
                    await context.close()
            for cat,_,key in CATEGORIES:
                candidates=[x for x in products if (x.get("categoryName") or x.get("category"))==cat and x.get("image")]
                candidates.sort(key=lambda x:len(x.get("images") or []),reverse=True)
                if not candidates: continue
                item=candidates[0];ident=item["id"]
                for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                    context=await viewport_context(browser,viewport);page=await context.new_page();errors=[]
                    page.on("pageerror",lambda e,a=errors:a.append(str(e)))
                    await page.goto(BASE_URL+f"product.html?id={ident}",wait_until="domcontentloaded",timeout=45000)
                    await page.wait_for_function("()=>{const x=document.querySelector('#productContent');return x&&!x.hidden}",timeout=30000)
                    await page.evaluate("""async()=>{const a=[...document.querySelectorAll('#productContent img')];a.forEach(i=>i.loading='eager');await Promise.all(a.map(i=>i.decode().catch(()=>null)));}""")
                    await page.wait_for_timeout(200);await page.screenshot(path=str(folder/mode/f"product-{ident}.jpg"),type="jpeg",quality=80,full_page=True);checks+=1
                    if errors: failures.append({"product":ident,"mode":mode,"page_errors":errors})
                    if mode=="desktop" and len(item.get("images") or [])>1:
                        main=page.locator("#productVisual img[data-gallery-main]")
                        if await main.count():
                            await main.click(force=True)
                            try:
                                await page.locator("#productLightbox").wait_for(state="visible",timeout=5000)
                                await page.screenshot(path=str(folder/"desktop"/f"gallery-{ident}.jpg"),type="jpeg",quality=80)
                                checks+=1
                            except Exception as e: failures.append({"product":ident,"gallery":"did not open","error":str(e)[:180]})
                    await context.close()
                    if mode=="desktop": details.append({"category":cat,"product_id":ident,"image_count":len(item.get("images") or [])})
            for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                context=await viewport_context(browser,viewport);page=await context.new_page()
                await page.goto(BASE_URL+"index.html",wait_until="domcontentloaded",timeout=45000)
                await page.evaluate("localStorage.setItem('aks_compare_selection_v1',JSON.stringify(['gpu-10','gpu-11']))")
                await page.goto(BASE_URL+"compare.html",wait_until="domcontentloaded",timeout=45000);await page.wait_for_timeout(800)
                await page.screenshot(path=str(folder/mode/"compare-gpus.jpg"),type="jpeg",quality=80,full_page=True);checks+=1
                await context.close()
            await browser.close()
    finally:
        server.terminate();server.wait(timeout=5)
    return {"checks":checks,"failures":failures,"category_pages":pages,"detail_pages":details}
def main():
    REPORT.mkdir(parents=True,exist_ok=True)
    sh("git","fetch","--no-tags","origin","main");sh("git","fetch","--no-tags","origin","photo-bg-stage-2")
    merge_base=out("git","merge-base","origin/main",SOURCE_REF)
    base=load_json_ref(merge_base,"products.json");source=load_json_ref(SOURCE_REF,"products.json")
    products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
    targets=[p for p in products if (p.get("categoryName") or p.get("category")) in ALLOWED]
    if len(targets)!=159: raise RuntimeError(f"Expected 159 target products, found {len(targets)}")
    ensure_photo_only(base,source,targets)
    changed_products=[];conflicts=[];summaries=[]
    groups=chunks(targets,12)
    for bi,group in enumerate(groups,1):
        products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
        touched,updated,conf=import_batch(group,products,base,source,merge_base)
        conflicts.extend(conf);changed_products.extend(updated)
        sh("git","add","products.json")
        for path in touched:
            if path!="products.json": sh("git","add","--",path)
        staged=out("git","diff","--cached","--name-only").splitlines()
        if staged:
            sh("git","commit","-m",f"photo-scale stage 2: apply transparent photo refs {bi:02d}/{len(groups):02d} ({len(group)} products)")
            sha=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2")
            summaries.append({"batch":bi,"product_count":len(group),"updated_photo_fields":updated,"files":staged,"commit":sha})
            print(f"PHOTO_FIELDS_BATCH {bi}/{len(groups)} products={len(group)} files={len(staged)} commit={sha}")
        else:
            sh("git","reset")
            print(f"PHOTO_FIELDS_BATCH {bi}/{len(groups)} products={len(group)} files=0")
    final_products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
    targets=[p for p in final_products if (p.get("categoryName") or p.get("category")) in ALLOWED]
    refs_by_cat=defaultdict(list)
    for p in targets:
        cat=p.get("categoryName") or p.get("category")
        for path in image_refs(p): refs_by_cat[cat].append((p["id"],p.get("name",""),path))
    alpha={"checked":0,"transparent":0,"opaque_or_no_alpha":[],"missing":[]}
    for cat,rows in refs_by_cat.items():
        for pid,name,path in rows:
            alpha["checked"]+=1;info=alpha_info(path)
            if not info.get("exists"): alpha["missing"].append({"id":pid,"path":path});continue
            if info.get("alpha"): alpha["transparent"]+=1
            else: alpha["opaque_or_no_alpha"].append({"id":pid,"name":name,"path":path})
    make_contact_sheets(final_products,"before")
    browser=asyncio.run(capture_before(final_products))
    audit={
        "base_main":"a919efa1e19be0fee27c7cddf2a682441c8ff24a",
        "source_branch":"photo-bg-stage-2",
        "merge_base":merge_base,
        "target_products":len(targets),
        "photo_fields_imported":sorted(set(changed_products)),
        "active_unique_photo_refs":len(set(path for rows in refs_by_cat.values() for _,_,path in rows)),
        "products_without_photo":[{"id":p["id"],"name":p.get("name"),"category":p.get("categoryName") or p.get("category")} for p in targets if not image_refs(p)],
        "image_alpha_audit":alpha,
        "asset_conflicts_preserved_current":conflicts,
        "field_import_commits":summaries,
        "before_browser":browser,
    }
    (REPORT/"audit-before.json").write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("CORRECTED_PRE_SCALE_AUDIT "+json.dumps({"target_products":len(targets),"refs":audit["active_unique_photo_refs"],"alpha":alpha,"conflicts":conflicts},ensure_ascii=False))
    print("CORRECTED_BEFORE_BROWSER "+json.dumps({"checks":browser["checks"],"failures":browser["failures"]},ensure_ascii=False))
    for path in [ROOT/"scripts/photo_scale_stage_2_import_fix.py",ROOT/".github/workflows/photo-scale-stage-2-import-fix.yml"]:
        if path.exists(): path.unlink()
    sh("git","add","reports/photo-scale-stage-2")
    sh("git","add","-u","scripts/photo_scale_stage_2_import_fix.py",".github/workflows/photo-scale-stage-2-import-fix.yml")
    if out("git","diff","--cached","--name-only"):
        sh("git","commit","-m","docs: refresh pre-scale audit after photo source import")
        sha=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2")
        print("CORRECTED_BEFORE_EVIDENCE_COMMIT "+sha)
if __name__=="__main__": main()
