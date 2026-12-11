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
EMOJI={"SSD":"💾","Охлаждение":"🌀"}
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
def alpha_info(path):
    try:
        with Image.open(ROOT/path) as im:
            mode=im.mode
            alpha = "A" in im.getbands()
            bounds=None
            if alpha:
                ch=im.getchannel("A")
                bounds=ch.getbbox()
                extrema=ch.getextrema()
                alpha=extrema[0] < 255
            return {"exists":True,"size":list(im.size),"mode":mode,"alpha":bool(alpha),"bbox":list(bounds) if bounds else None}
    except Exception as e:
        return {"exists":False,"error":str(e)}
def replace_missing_card(page_path,product_id,emoji):
    p=ROOT/page_path
    text=p.read_text(encoding="utf-8")
    pat=re.compile(r'(<article\\b[^>]*data-product-id=["\\']'+re.escape(product_id)+r'["\\'][^>]*>[\\s\\S]*?</article>)')
    matches=list(pat.finditer(text))
    if not matches:
        return 0
    changed=0
    for m in reversed(matches):
        card=m.group(1)
        img=re.search(r'<img\\b[^>]*>',card)
        if not img:
            continue
        card2=card[:img.start()]+'<span class="placeholder-icon">'+emoji+'</span>'+card[img.end():]
        text=text[:m.start()]+card2+text[m.end():]
        changed+=1
    if changed:
        p.write_text(text,encoding="utf-8")
    return changed
def image_refs(product):
    vals=[]
    if isinstance(product.get("image"),str) and product["image"]: vals.append(product["image"])
    vals.extend(x for x in (product.get("images") or []) if isinstance(x,str) and x)
    return list(dict.fromkeys(vals))
def make_sheets(products):
    folder=REPORT/"contact-sheets"/"before"
    folder.mkdir(parents=True,exist_ok=True)
    fonts=ImageFont.load_default()
    for cat,page,key in CATEGORIES:
        rows=[]
        for product in products:
            if (product.get("categoryName") or product.get("category")) != cat: continue
            for path in image_refs(product):
                info=alpha_info(path)
                if not info.get("exists"): continue
                rows.append((product["id"],product.get("name",""),path))
        per_sheet=32
        for page_index,start in enumerate(range(0,len(rows),per_sheet),1):
            batch=rows[start:start+per_sheet]
            cols=4; tw,th=360,270
            sheet=Image.new("RGB",(cols*tw,math.ceil(len(batch)/cols)*th),(244,246,250))
            d=ImageDraw.Draw(sheet)
            for i,(pid,name,path) in enumerate(batch):
                x=(i%cols)*tw;y=(i//cols)*th
                with Image.open(ROOT/path) as source:
                    src=source.convert("RGBA")
                    src.thumbnail((tw-26,th-72),Image.Resampling.LANCZOS)
                    plate=Image.new("RGBA",(tw-26,th-72),(244,246,250,255))
                    plate.alpha_composite(src,((plate.width-src.width)//2,(plate.height-src.height)//2))
                    sheet.paste(plate.convert("RGB"),(x+13,y+8))
                d.text((x+10,y+th-58),f"{pid}  {Path(path).name}",font=fonts,fill=(24,30,45))
                d.text((x+10,y+th-40),name[:52],font=fonts,fill=(74,82,98))
                d.text((x+10,y+th-22),path[:54],font=fonts,fill=(108,115,130))
            filename=f"{key}-{page_index:02d}.jpg" if len(rows)>per_sheet else f"{key}.jpg"
            sheet.save(folder/filename,"JPEG",quality=82,optimize=True)
        print(f"CONTACT BEFORE {key}: {len(rows)}")
def load_ref_json(ref,path):
    data=git_bytes(ref,path)
    if data is None: raise RuntimeError(f"Missing {ref}:{path}")
    return json.loads(data.decode("utf-8"))
def fields(p):
    return {"image":p.get("image"),"images":p.get("images",[])}
def ensure_photo_only_source(base,src,products):
    base_by={p["id"]:p for p in base}; src_by={p["id"]:p for p in src}
    violations=[]
    for product in products:
        ident=product["id"]; b=base_by.get(ident); s=src_by.get(ident)
        if not b or not s: continue
        changed=[k for k in set(b)|set(s) if json.dumps(b.get(k),ensure_ascii=False,sort_keys=True)!=json.dumps(s.get(k),ensure_ascii=False,sort_keys=True)]
        nonphoto=[k for k in changed if k not in {"image","images"}]
        if nonphoto: violations.append({"id":ident,"fields":nonphoto})
    if violations: raise RuntimeError("Source branch has non-photo changes in target records: "+json.dumps(violations,ensure_ascii=False))
def chunk_products(products,size=12):
    groups=[];i=0
    while len(products)-i>15:
        groups.append(products[i:i+size]);i+=size
    if i<len(products):groups.append(products[i:])
    return groups
def import_assets_for_batch(group,products,base_products,source_products,merge_base,commit_index):
    current_by={p["id"]:p for p in products}
    base_by={p["id"]:p for p in base_products}
    src_by={p["id"]:p for p in source_products}
    modified=[]
    field_conflicts=[]
    new_missing=[]
    for target in group:
        ident=target["id"]
        cur=current_by[ident]; base=base_by.get(ident); src=src_by.get(ident)
        if not base or not src: continue
        bfields=fields(base); cfields=fields(cur); sfields=fields(src)
        if sfields==bfields: continue
        if cfields==bfields or cfields==sfields:
            if cfields!=sfields:
                old_img=cur.get("image")
                cur["image"]=src.get("image")
                cur["images"]=src.get("images",[])
                modified.append("products.json")
                if old_img and not cur.get("image"): new_missing.append((ident,cur.get("categoryName") or cur.get("category"),cur.get("categoryUrl","")))
        else:
            field_conflicts.append(ident)
    category_pages={cat:path for cat,path,key in CATEGORIES}
    for ident,cat,url in new_missing:
        page=Path(url).name if url else category_pages.get(cat)
        emoji=EMOJI.get(cat,"📦")
        if page and (ROOT/page).exists():
            n=replace_missing_card(page,ident,emoji)
            if n: modified.append(page)
    # Ensure a source image shared with non-target products is copied to an isolated stage-specific path.
    target_ids={p["id"] for p in group}
    all_owners=defaultdict(list)
    for p in products:
        for path in image_refs(p): all_owners[path].append(p)
    refs=[]
    for target in group:
        for path in image_refs(current_by[target["id"]]):
            refs.append((target["id"],path))
    refs=list(dict.fromkeys(refs))
    for ident,path in refs:
        src_sha=git_blob(SOURCE_REF,path)
        if not src_sha: continue
        base_sha=git_blob(merge_base,path)
        cur_sha=git_blob("HEAD",path)
        if src_sha==base_sha or cur_sha==src_sha: continue
        if cur_sha==base_sha or cur_sha is None:
            data=git_bytes(SOURCE_REF,path)
            if data is None: continue
            dst=ROOT/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(data)
            modified.append(path)
            continue
        # A current/main version changed after the shared base. Keep it if it already has transparency;
        # import the stage-2 source only when it supplies transparency that the current version lacks.
        current_info=alpha_info(path)
        source_data=git_bytes(SOURCE_REF,path)
        source_alpha=False
        if source_data:
            try:
                from io import BytesIO
                with Image.open(BytesIO(source_data)) as im:
                    if "A" in im.getbands(): source_alpha=im.getchannel("A").getextrema()[0]<255
            except Exception: pass
        if source_alpha and not current_info.get("alpha"):
            dst=ROOT/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes(source_data)
            modified.append(path)
        else:
            field_conflicts.append(f"asset:{path}")
    return sorted(set(modified)),field_conflicts
def screen_context(browser,viewport):
    return browser.new_context(viewport=viewport,device_scale_factor=1)
async def load_catalog_page(page,path):
    await page.goto(BASE_URL+path,wait_until="domcontentloaded",timeout=45000)
    await page.locator("article.product-card").first.wait_for(timeout=30000)
    await page.evaluate("""async()=>{const imgs=[...document.querySelectorAll('.product-image img')];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>null)));}""")
    await page.wait_for_timeout(300)
async def capture_screenshots(products):
    SCREEN=REPORT/"screenshots"/"before"
    (SCREEN/"desktop").mkdir(parents=True,exist_ok=True)
    (SCREEN/"mobile").mkdir(parents=True,exist_ok=True)
    failures=[];checks=0;page_stats=[]
    proc=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try:
        for _ in range(40):
            try:
                with socket.create_connection(("127.0.0.1",8765),timeout=0.5): break
            except OSError: time.sleep(0.25)
        async with async_playwright() as p:
            browser=await p.chromium.launch()
            for cat,path,key in CATEGORIES:
                expected={x["id"] for x in products if (x.get("categoryName") or x.get("category"))==cat}
                for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                    context=await screen_context(browser,viewport);page=await context.new_page()
                    page_errors=[];page.on("pageerror",lambda e,arr=page_errors:arr.append(str(e)))
                    await load_catalog_page(page,path)
                    ids=await page.locator("article.product-card").evaluate_all("(cards)=>cards.map(c=>c.dataset.productId).filter(Boolean)")
                    missing=sorted(expected-set(ids))
                    if missing: failures.append({"page":path,"mode":mode,"missing_products":missing})
                    broken=await page.locator(".product-image img").evaluate_all("(imgs)=>imgs.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
                    if broken: failures.append({"page":path,"mode":mode,"broken_images":broken})
                    if page_errors: failures.append({"page":path,"mode":mode,"page_errors":page_errors})
                    await page.screenshot(path=str(SCREEN/mode/f"{key}.jpg"),type="jpeg",quality=78,full_page=True)
                    checks+=1
                    if mode=="desktop": page_stats.append({"category":cat,"products_expected":len(expected),"cards_rendered":len(ids),"missing":missing})
                    await context.close()
            # Individual pages and gallery for the most complete product gallery in every category.
            detail_records=[]
            for cat,path,key in CATEGORIES:
                candidates=[x for x in products if (x.get("categoryName") or x.get("category"))==cat and x.get("image")]
                candidates.sort(key=lambda x:len(x.get("images") or []),reverse=True)
                if not candidates: continue
                product=candidates[0];ident=product["id"]
                for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                    context=await screen_context(browser,viewport);page=await context.new_page()
                    page_errors=[];page.on("pageerror",lambda e,arr=page_errors:arr.append(str(e)))
                    await page.goto(BASE_URL+f"product.html?id={ident}",wait_until="domcontentloaded",timeout=45000)
                    await page.wait_for_function("()=>{const e=document.querySelector('#productContent');return e&&!e.hidden}",timeout=30000)
                    await page.evaluate("""async()=>{const imgs=[...document.querySelectorAll('#productContent img')];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>null)));}""")
                    await page.wait_for_timeout(200)
                    await page.screenshot(path=str(SCREEN/mode/f"product-{ident}.jpg"),type="jpeg",quality=80,full_page=True)
                    checks+=1
                    if page_errors: failures.append({"product":ident,"mode":mode,"page_errors":page_errors})
                    if mode=="desktop" and len(product.get("images") or [])>1:
                        main=page.locator("#productVisual img[data-gallery-main]")
                        if await main.count():
                            await main.click(force=True)
                            try:
                                await page.locator("#productLightbox").wait_for(state="visible",timeout=5000)
                                await page.screenshot(path=str(SCREEN/"desktop"/f"gallery-{ident}.jpg"),type="jpeg",quality=80,full_page=False)
                                checks+=1
                            except Exception as e: failures.append({"product":ident,"gallery":"did not open","error":str(e)[:180]})
                    await context.close()
                    if mode=="desktop": detail_records.append({"category":cat,"product_id":ident,"image_count":len(product.get("images") or [])})
            # Compare view with two in-scope graphics cards.
            for mode,viewport in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
                context=await screen_context(browser,viewport);page=await context.new_page()
                await page.goto(BASE_URL+"index.html",wait_until="domcontentloaded",timeout=45000)
                await page.evaluate("localStorage.setItem('aks_compare_selection_v1', JSON.stringify(['gpu-10','gpu-11']))")
                await page.goto(BASE_URL+"compare.html",wait_until="domcontentloaded",timeout=45000)
                await page.wait_for_timeout(800)
                await page.screenshot(path=str(SCREEN/mode/"compare-gpus.jpg"),type="jpeg",quality=80,full_page=True)
                checks+=1
                await context.close()
            await browser.close()
    finally:
        proc.terminate();proc.wait(timeout=5)
    return {"checks":checks,"failures":failures,"category_pages":page_stats,"detail_pages":detail_records}
def main():
    REPORT.mkdir(parents=True,exist_ok=True)
    sh("git","fetch","--no-tags","origin","main")
    sh("git","fetch","--no-tags","origin","photo-bg-stage-2")
    merge_base=out("git","merge-base","origin/main",SOURCE_REF)
    base_products=load_ref_json(merge_base,"products.json")
    source_products=load_ref_json(SOURCE_REF,"products.json")
    products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
    targets=[p for p in products if (p.get("categoryName") or p.get("category")) in ALLOWED]
    ensure_photo_only_source(base_products,source_products,targets)
    groups=chunk_products(targets,12)
    imported=[];conflicts=[];commit_summaries=[]
    for bi,group in enumerate(groups,1):
        # Re-read the working copy so previous commits are preserved.
        current=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
        changes,conf=import_assets_for_batch(group,current,base_products,source_products,merge_base,bi)
        conflicts.extend(conf)
        sh("git","add","products.json")
        for p in changes:
            if p!="products.json": sh("git","add","--",p)
        staged=out("git","diff","--cached","--name-only").splitlines()
        if staged:
            message=f"photo-scale stage 2: import transparent sources {bi:02d}/{len(groups):02d} ({len(group)} products)"
            sh("git","commit","-m",message)
            sha=out("git","rev-parse","HEAD")
            sh("git","push","origin","HEAD:photo-scale-stage-2")
            imported.extend(changes)
            commit_summaries.append({"batch":bi,"products":[x["id"] for x in group],"files":staged,"commit":sha})
            print(f"IMPORT_BATCH {bi}/{len(groups)} products={len(group)} files={len(staged)} commit={sha}")
        else:
            sh("git","reset")
            print(f"IMPORT_BATCH {bi}/{len(groups)} products={len(group)} files=0 (already current)")
    final_products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
    refs_by_cat=defaultdict(list)
    for p in final_products:
        cat=p.get("categoryName") or p.get("category")
        if cat in ALLOWED:
            for path in image_refs(p): refs_by_cat[cat].append((p["id"],p.get("name",""),path))
    alpha_stats={"checked":0,"transparent":0,"opaque_or_no_alpha":0,"missing":[]}
    for cat,files in refs_by_cat.items():
        for pid,name,path in files:
            alpha_stats["checked"]+=1;info=alpha_info(path)
            if not info.get("exists"): alpha_stats["missing"].append({"id":pid,"path":path});continue
            if info.get("alpha"): alpha_stats["transparent"]+=1
            else: alpha_stats["opaque_or_no_alpha"]+=1
    make_sheets(final_products)
    browser=asyncio.run(capture_screenshots(final_products))
    audit={
        "base_main":"a919efa1e19be0fee27c7cddf2a682441c8ff24a",
        "source_branch":"photo-bg-stage-2",
        "merge_base":merge_base,
        "target_products":len(targets),
        "products_without_photo":[{"id":p["id"],"name":p.get("name"),"category":p.get("categoryName") or p.get("category")} for p in final_products if (p.get("categoryName") or p.get("category")) in ALLOWED and not image_refs(p)],
        "active_unique_photo_refs":len(set(path for xs in refs_by_cat.values() for _,_,path in xs)),
        "image_alpha_audit":alpha_stats,
        "imported_files":sorted(set(imported)),
        "conflicts_preserved_current":conflicts,
        "import_commits":commit_summaries,
        "before_browser":browser,
    }
    (REPORT/"audit-before.json").write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("PREPARE_AUDIT "+json.dumps({k:audit[k] for k in ["target_products","active_unique_photo_refs","image_alpha_audit","conflicts_preserved_current"]},ensure_ascii=False))
    print("BROWSER_BEFORE "+json.dumps({"checks":browser["checks"],"failures":browser["failures"]},ensure_ascii=False))
    # Remove temporary automation from this branch after evidence is written.
    for path in [ROOT/"scripts/photo_scale_stage_2_prepare.py",ROOT/".github/workflows/photo-scale-stage-2-prepare.yml"]:
        if path.exists(): path.unlink()
    sh("git","add","reports/photo-scale-stage-2")
    sh("git","add","-u","scripts/photo_scale_stage_2_prepare.py",".github/workflows/photo-scale-stage-2-prepare.yml")
    if out("git","diff","--cached","--name-only"):
        sh("git","commit","-m","docs: capture pre-scale component catalog")
        sha=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2")
        print("BEFORE_EVIDENCE_COMMIT "+sha)
if __name__=="__main__": main()
