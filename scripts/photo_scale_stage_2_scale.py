import asyncio, json, math, os, socket, subprocess, sys, time
from collections import defaultdict
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parents[1]
REPORT=ROOT/"reports/photo-scale-stage-2"
BASE_URL="http://127.0.0.1:8765/"
CATEGORIES=[
 ("Процессоры","rgw_page_processors.html","processors",0.84),
 ("Видеокарты","rgw_page_gpus.html","gpus",0.84),
 ("Материнские платы","rgw_page_motherboards.html","motherboards",0.82),
 ("Оперативная память","rgw_page_ram.html","ram",0.86),
 ("SSD","rgw_page_ssd.html","ssd",0.86),
 ("HDD","rgw_page_hdd.html","hdd",0.84),
 ("Блоки питания","rgw_page_power_supplies.html","power_supplies",0.84),
 ("Корпуса","rgw_page_cases.html","cases",0.82),
 ("Охлаждение","rgw_page_cooling.html","cooling",0.84),
]
FILL={x[0]:x[3] for x in CATEGORIES}

def sh(*args,check=True,capture=False):
 return subprocess.run(args,cwd=ROOT,check=check,stdout=subprocess.PIPE if capture else None,stderr=subprocess.PIPE if capture else None)
def out(*args):
 return sh(*args,capture=True).stdout.decode("utf-8").strip()
def refs(p):
 vals=[]
 if isinstance(p.get("image"),str) and p["image"]: vals.append(p["image"])
 vals.extend(x for x in (p.get("images") or []) if isinstance(x,str) and x)
 return list(dict.fromkeys(vals))
def chunks(items,size=12):
 groups=[];i=0
 while len(items)-i>15: groups.append(items[i:i+size]);i+=size
 if i<len(items):groups.append(items[i:])
 return groups
def measure(path):
 try:
  with Image.open(ROOT/path) as im:
   rgba=im.convert("RGBA");a=rgba.getchannel("A");box=a.getbbox()
   if box is None:return {"exists":True,"size":list(im.size),"alpha":True,"empty":True}
   l,t,r,b=box;w,h=im.size
   return {"exists":True,"size":[w,h],"alpha":a.getextrema()[0]<255,"empty":False,"bbox":[l,t,r,b],"fill":max((r-l)/w,(b-t)/h),"center":[(l+r)/2/w,(t+b)/2/h]}
 except Exception as e:return {"exists":False,"error":str(e)}
def pixel_equal_visible(a,b):
 if a.size!=b.size:return False
 d=ImageChops.difference(a,b)
 if d.getchannel("A").getbbox():return False
 mask=a.getchannel("A").point(lambda x:255 if x>0 else 0)
 return all(not ImageChops.multiply(d.getchannel(k),mask).getbbox() for k in ("R","G","B"))
def process(path,target):
 with Image.open(ROOT/path) as im:
  original=im.convert("RGBA");original.load();alpha=original.getchannel("A")
  if alpha.getextrema()[0]>=255:return {"path":path,"status":"opaque"}
  box=alpha.getbbox()
  if box is None:return {"path":path,"status":"empty_alpha"}
  l,t,r,b=box;w,h=original.size;bw,bh=r-l,b-t
  before=max(bw/w,bh/h);center=((l+r)/2/w,(t+b)/2/h)
  if abs(before-target)<=.012 and abs(center[0]-.5)<=.008 and abs(center[1]-.5)<=.008:
   return {"path":path,"status":"already_standard","before_size":[w,h],"bbox":list(box),"before_fill":round(before,5),"target_fill":target,"scale_factor":1.0}
  cropped=original.crop(box);cw=max(bw,int(math.ceil(bw/target)));ch=max(bh,int(math.ceil(bh/target)))
  ox=(cw-bw)//2;oy=(ch-bh)//2
  canvas=Image.new("RGBA",(cw,ch),(0,0,0,0));canvas.alpha_composite(cropped,(ox,oy))
  dest=ROOT/path;tmp=dest.with_name(dest.name+".scale-tmp");fmt=im.format or dest.suffix.lstrip(".").upper()
  if fmt.upper()=="WEBP":kw={"format":"WEBP","lossless":True,"quality":100,"method":6}
  elif fmt.upper()=="PNG":kw={"format":"PNG","optimize":True}
  else:return {"path":path,"status":"unsupported_format","format":fmt}
  canvas.save(tmp,**kw);os.replace(tmp,dest)
 with Image.open(dest) as check:
  result=check.convert("RGBA");result.load()
  if not pixel_equal_visible(cropped,result.crop((ox,oy,ox+bw,oy+bh))):raise RuntimeError("Visible pixel mismatch: "+path)
  obox=result.getchannel("A").getbbox()
  if obox is None:raise RuntimeError("Alpha disappeared: "+path)
  ol,ot,orr,ob=obox;after=max((orr-ol)/result.width,(ob-ot)/result.height);oc=((ol+orr)/2/result.width,(ot+ob)/2/result.height)
  if not .80<=after<=.90:raise RuntimeError("Fill outside target range: "+path+" "+str(after))
  if abs(oc[0]-.5)>.01 or abs(oc[1]-.5)>.01:raise RuntimeError("Center mismatch: "+path)
 return {"path":path,"status":"adjusted","before_size":[w,h],"after_size":[cw,ch],"bbox":list(box),"before_fill":round(before,5),"after_fill":round(after,5),"target_fill":target,"center_before":center,"center_after":oc,"scale_factor":round(after/before,5),"pixels_resampled":False,"details_cropped":False}
def contact_sheets(products):
 folder=REPORT/"contact-sheets"/"after";folder.mkdir(parents=True,exist_ok=True);font=ImageFont.load_default()
 for cat,page,key,target in CATEGORIES:
  rows=[]
  for p in products:
   if (p.get("categoryName") or p.get("category"))!=cat:continue
   for path in refs(p):
    if (ROOT/path).exists():rows.append((p["id"],p.get("name",""),path))
  for n,start in enumerate(range(0,len(rows),32),1):
   group=rows[start:start+32];tw,th=360,270;sheet=Image.new("RGB",(4*tw,math.ceil(len(group)/4)*th),(244,246,250));d=ImageDraw.Draw(sheet)
   for i,(pid,name,path) in enumerate(group):
    x=(i%4)*tw;y=(i//4)*th
    with Image.open(ROOT/path) as im:
     src=im.convert("RGBA");src.thumbnail((tw-26,th-72),Image.Resampling.LANCZOS);tile=Image.new("RGBA",(tw-26,th-72),(244,246,250,255));tile.alpha_composite(src,((tile.width-src.width)//2,(tile.height-src.height)//2));sheet.paste(tile.convert("RGB"),(x+13,y+8))
    d.text((x+10,y+th-58),f"{pid} {Path(path).name}",font=font,fill=(24,30,45));d.text((x+10,y+th-40),name[:52],font=font,fill=(74,82,98));d.text((x+10,y+th-22),path[:54],font=font,fill=(108,115,130))
   filename=f"{key}-{n:02d}.jpg" if len(rows)>32 else f"{key}.jpg";sheet.save(folder/filename,"JPEG",quality=82,optimize=True)
  print(f"CONTACT AFTER {key}: {len(rows)}")
def category_stats(products,records):
 byp=defaultdict(list)
 for row in records:
  for pid in row["product_ids"]:byp[pid].append(row)
 outstats={}
 for cat,page,key,target in CATEGORIES:
  ps=[p for p in products if (p.get("categoryName") or p.get("category"))==cat]
  outstats[cat]={"products":len(ps),"with_photos":sum(bool(refs(p)) for p in ps),"without_photos":[p["id"] for p in ps if not refs(p)],"photo_refs":sum(len(refs(p)) for p in ps),"adjusted_products":sum(any(x["status"]=="adjusted" for x in byp[p["id"]]) for p in ps),"adjusted_refs":sum(x["status"]=="adjusted" for x in records if x["category"]==cat),"already_standard_refs":sum(x["status"]=="already_standard" for x in records if x["category"]==cat),"target_fill":target}
 return outstats
async def load_cat(page,path):
 await page.goto(BASE_URL+path,wait_until="domcontentloaded",timeout=45000);await page.locator("article.product-card").first.wait_for(timeout=30000)
 await page.evaluate("""async()=>{const a=[...document.querySelectorAll('.product-image img')];a.forEach(i=>i.loading='eager');await Promise.all(a.map(i=>i.decode().catch(()=>null)));}""");await page.wait_for_timeout(250)
async def browser_after(products):
 folder=REPORT/"screenshots"/"after";(folder/"desktop").mkdir(parents=True,exist_ok=True);(folder/"mobile").mkdir(parents=True,exist_ok=True)
 errors=[];checks=0;pages=[];details=[];server=subprocess.Popen([sys.executable,"-m","http.server","8765","--bind","127.0.0.1"],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 try:
  for _ in range(40):
   try:
    with socket.create_connection(("127.0.0.1",8765),timeout=.5):break
   except OSError:time.sleep(.25)
  async with async_playwright() as p:
   browser=await p.chromium.launch()
   for cat,path,key,target in CATEGORIES:
    expected={x["id"] for x in products if (x.get("categoryName") or x.get("category"))==cat}
    for mode,view in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
     ctx=await browser.new_context(viewport=view,device_scale_factor=1);page=await ctx.new_page();errs=[];page.on("pageerror",lambda e,a=errs:a.append(str(e)))
     await load_cat(page,path);ids=await page.locator("article.product-card").evaluate_all("(a)=>a.map(x=>x.dataset.productId).filter(Boolean)")
     missing=sorted(expected-set(ids));broken=await page.locator(".product-image img").evaluate_all("(a)=>a.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)")
     if missing:errors.append({"page":path,"mode":mode,"missing_products":missing})
     if broken:errors.append({"page":path,"mode":mode,"broken_images":broken})
     if errs:errors.append({"page":path,"mode":mode,"page_errors":errs})
     await page.screenshot(path=str(folder/mode/f"{key}.jpg"),type="jpeg",quality=78,full_page=True);checks+=1
     if mode=="desktop":pages.append({"category":cat,"expected":len(expected),"rendered":len(ids),"missing":missing})
     await ctx.close()
   for cat,pagepath,key,target in CATEGORIES:
    candidates=[x for x in products if (x.get("categoryName") or x.get("category"))==cat and x.get("image")];candidates.sort(key=lambda x:len(x.get("images") or []),reverse=True)
    if not candidates:continue
    item=candidates[0];pid=item["id"]
    for mode,view in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
     ctx=await browser.new_context(viewport=view,device_scale_factor=1);page=await ctx.new_page();errs=[];page.on("pageerror",lambda e,a=errs:a.append(str(e)))
     await page.goto(BASE_URL+f"product.html?id={pid}",wait_until="domcontentloaded",timeout=45000);await page.wait_for_function("()=>{const x=document.querySelector('#productContent');return x&&!x.hidden}",timeout=30000)
     await page.evaluate("""async()=>{const a=[...document.querySelectorAll('#productContent img')];a.forEach(i=>i.loading='eager');await Promise.all(a.map(i=>i.decode().catch(()=>null)));}""");await page.wait_for_timeout(200)
     await page.screenshot(path=str(folder/mode/f"product-{pid}.jpg"),type="jpeg",quality=80,full_page=True);checks+=1
     if errs:errors.append({"product":pid,"mode":mode,"page_errors":errs})
     if mode=="desktop" and len(item.get("images") or [])>1:
      main=page.locator("#productVisual img[data-gallery-main]")
      if await main.count():
       await main.click(force=True)
       try:await page.locator("#productLightbox").wait_for(state="visible",timeout=5000);await page.screenshot(path=str(folder/"desktop"/f"gallery-{pid}.jpg"),type="jpeg",quality=80);checks+=1
       except Exception as e:errors.append({"product":pid,"gallery":"did not open","error":str(e)[:180]})
     await ctx.close()
     if mode=="desktop":details.append({"category":cat,"product_id":pid,"image_count":len(item.get("images") or [])})
   for mode,view in [("desktop",{"width":1366,"height":768}),("mobile",{"width":390,"height":844})]:
    ctx=await browser.new_context(viewport=view,device_scale_factor=1);page=await ctx.new_page();await page.goto(BASE_URL+"index.html",wait_until="domcontentloaded",timeout=45000)
    await page.evaluate("localStorage.setItem('aks_compare_selection_v1',JSON.stringify(['gpu-10','gpu-11']))");await page.goto(BASE_URL+"compare.html",wait_until="domcontentloaded",timeout=45000);await page.wait_for_timeout(800);await page.screenshot(path=str(folder/mode/"compare-gpus.jpg"),type="jpeg",quality=80,full_page=True);checks+=1;await ctx.close()
   await browser.close()
 finally:server.terminate();server.wait(timeout=5)
 return {"checks":checks,"failures":errors,"category_pages":pages,"detail_pages":details}
def main():
 REPORT.mkdir(parents=True,exist_ok=True);products=json.loads((ROOT/"products.json").read_text(encoding="utf-8"))
 targets=[p for p in products if (p.get("categoryName") or p.get("category")) in FILL]
 if len(targets)!=159:raise RuntimeError(f"Expected 159 products, found {len(targets)}")
 users=defaultdict(list);cats={};fills={}
 for p in targets:
  cat=p.get("categoryName") or p.get("category")
  for path in refs(p):users[path].append(p["id"]);cats[path]=cat;fills[path]=FILL[cat]
 records=[];batches=[];progress=REPORT/"progress.json";groups=chunks(targets,12)
 for index,group in enumerate(groups,1):
  paths=[]
  for p in group:
   for path in refs(p):
    if path not in paths:paths.append(path)
  batchrows=[];changed=[]
  for path in paths:
   row=process(path,fills[path]);row["category"]=cats[path];row["product_ids"]=users[path];records.append(row);batchrows.append(row)
   if row["status"]=="adjusted":changed.append(path)
  summary={"batch":index,"product_count":len(group),"products":[p["id"] for p in group],"photo_refs":len(paths),"adjusted_refs":len(changed),"already_standard_refs":sum(x["status"]=="already_standard" for x in batchrows),"issues":[x for x in batchrows if x["status"] not in {"adjusted","already_standard"}]}
  batches.append(summary);progress.write_text(json.dumps({"target_products":159,"completed_batches":batches},ensure_ascii=False,indent=2)+"\n",encoding="utf-8");sh("git","add",str(progress.relative_to(ROOT)))
  if changed:sh("git","add","--",*changed)
  sh("git","commit","-m",f"photo-scale stage 2: normalize image scale {index:02d}/{len(groups):02d} ({len(group)} products)")
  commit=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2");summary["commit"]=commit
  print(f"SCALE_BATCH {index}/{len(groups)} products={len(group)} refs={len(paths)} adjusted={len(changed)} commit={commit}")
 progress.write_text(json.dumps({"target_products":159,"completed_batches":batches},ensure_ascii=False,indent=2)+"\n",encoding="utf-8");sh("git","add",str(progress.relative_to(ROOT)));sh("git","commit","-m","docs: record stage 2 batch checkpoints");checkpoint=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2")
 contact_sheets(targets);browser=asyncio.run(browser_after(targets))
 missing=[];opaque=[];post=[]
 for path,pids in users.items():
  info=measure(path)
  if not info.get("exists"):missing.append({"path":path,"product_ids":pids});continue
  if not info.get("alpha"):opaque.append({"path":path,"product_ids":pids})
  post.append({"path":path,"product_ids":pids,"size":info["size"],"alpha":info["alpha"],"bbox":info.get("bbox"),"fill":round(info.get("fill",0),5),"center":info.get("center")})
 no_photo=[{"id":p["id"],"name":p.get("name"),"category":p.get("categoryName") or p.get("category")} for p in targets if not refs(p)]
 stats={"target_products":len(targets),"products_with_photos":len(targets)-len(no_photo),"products_without_photos":no_photo,"active_unique_photo_refs":len(users),"processed_refs":sum(x["status"]=="adjusted" for x in records),"already_standard_refs":sum(x["status"]=="already_standard" for x in records),"opaque_refs":[x for x in records if x["status"]=="opaque"],"empty_alpha_refs":[x for x in records if x["status"]=="empty_alpha"],"unsupported_refs":[x for x in records if x["status"]=="unsupported_format"],"missing_refs":missing,"opaque_after":opaque,"post_scale_alpha_audit":post,"per_category":category_stats(targets,records),"browser_after":browser,"batch_commits":batches,"checkpoint_commit":checkpoint,"image_operations":{"lossless":True,"pixels_resampled":False,"details_cropped":False,"target_fill_percent":{"min":82,"max":86},"transparent_canvas":True}}
 (REPORT/"audit-after.json").write_text(json.dumps(stats,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
 before=json.loads((REPORT/"audit-before.json").read_text(encoding="utf-8"))
 byp=defaultdict(list)
 for row in records:
  for pid in row["product_ids"]:byp[pid].append(row)
 rows=[]
 for cat,page,key,target in CATEGORIES:
  rows.extend([f"### {cat}\n","| ID | Товар | Фото | Исправлено | Уже соответствовало |","|---|---|---:|---:|---:|"])
  for p in [x for x in targets if (x.get("categoryName") or x.get("category"))==cat]:
   rr=byp[p["id"]];adj=sum(x["status"]=="adjusted" for x in rr);std=sum(x["status"]=="already_standard" for x in rr)
   rows.append(f"| {p['id']} | {p.get('name','').replace('|','/')} | {len(refs(p))} | {adj} | {std} |")
  rows.append("")
 shots=[f"- {key}: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/{key}.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/{key}.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/{key}.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/{key}.jpg)" for _,_,key,_ in CATEGORIES]
 issues=sum(len(stats[x]) for x in ("opaque_refs","empty_alpha_refs","unsupported_refs","missing_refs"))+len(opaque)+len(browser["failures"])
 report=["# АКС — корректировка масштаба фотографий. Этап 2 из 5","","Рабочая ветка: photo-scale-stage-2. Основная ветка не изменялась.","","## Результат","",f"- Проверено товаров: **{len(targets)} из 159**.",f"- Проверено активных основных и дополнительных фотографий: **{len(users)}**.",f"- Изображений скорректировано: **{stats['processed_refs']}**.",f"- Уже соответствовали масштабу и центру: **{stats['already_standard_refs']}**.",f"- Без пригодной фотографии: **{len(no_photo)} товаров** (22 без исходного фото; 6 графических заглушек сняты на этапе удаления фона).",f"- Оставшиеся проблемы с альфа-каналом, форматом, загрузкой или отображением: **{issues}**.","","## Метод корректировки","","Для каждого изображения отдельно вычислялась видимая область альфа-канала. Удалялись только полностью прозрачные поля; видимые пиксели объекта, включая провода, разъёмы, контакты, радиаторы и тонкие детали, сохранялись без ресэмплинга. Объект центрировался на прозрачном холсте: заполнение длинной стороны 82–86% в зависимости от категории. WebP сохранялся без потерь; видимые пиксели проверялись сравнением до и после.","","## Категории и браузерная проверка","","Сняты страницы всех 9 категорий при 1366×768 и 390×844; проверено наличие всех карточек и загрузка фото. Дополнительно открыты индивидуальные страницы, галереи и сравнение видеокарт. До масштабирования: 45 проверок, ошибок "+str(len(before["before_browser"]["failures"]))+". После: "+str(browser["checks"])+" проверок, ошибок "+str(len(browser["failures"]))+".","",*shots,"","Контакт-листы всех активных фото находятся в reports/photo-scale-stage-2/contact-sheets/before/ и reports/photo-scale-stage-2/contact-sheets/after/.","","## Список проверенных товаров и исправлений","",*rows,"## Индивидуальные карточки, галереи и сравнение","","Снимки находятся в reports/photo-scale-stage-2/screenshots/{before,after}/{desktop,mobile}/. Файлы gallery-<ID>.jpg показывают открытую галерею; product-<ID>.jpg — карточку; compare-gpus.jpg — сравнение двух видеокарт.","","## Изменённые файлы и откат","",f"Скорректировано {stats['processed_refs']} файлов; полный список путей и метрик до/после — reports/photo-scale-stage-2/audit-after.json. Обработанные прозрачные фотографии подключены у {len(before['photo_fields_imported'])} товаров; в products.json изменялись только image и images. Исходники остаются в истории Git и восстанавливаются возвратом соответствующего пакетного коммита.","CSS, JavaScript, цены, остатки, характеристики, совместимость, ID, SKU и коды 1С не изменялись.","","## Пакетные коммиты",""]
 rows2=[f"- Batch {x['batch']:02d}: {x['product_count']} товаров, {x['photo_refs']} фото; скорректировано {x['adjusted_refs']}; commit {x['commit']}." for x in batches]
 report.extend(rows2)
 (ROOT/"AKS_PHOTO_SCALE_STAGE_2.md").write_text("\n".join(report)+"\n",encoding="utf-8")
 for path in [ROOT/"scripts/photo_scale_stage_2_scale.py",ROOT/".github/workflows/photo-scale-stage-2-scale.yml"]:
  if path.exists():path.unlink()
 sh("git","add","AKS_PHOTO_SCALE_STAGE_2.md","reports/photo-scale-stage-2")
 sh("git","add","-u","scripts/photo_scale_stage_2_scale.py",".github/workflows/photo-scale-stage-2-scale.yml")
 sh("git","commit","-m","docs: report stage 2 photo scale review")
 sha=out("git","rev-parse","HEAD");sh("git","push","origin","HEAD:photo-scale-stage-2")
 print("FINAL_REPORT_COMMIT "+sha)
 print("FINAL_AUDIT "+json.dumps({"products":len(targets),"refs":len(users),"adjusted":stats["processed_refs"],"already_standard":stats["already_standard_refs"],"issues":issues,"browser_failures":browser["failures"]},ensure_ascii=False))
if __name__=="__main__":main()
