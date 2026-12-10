import asyncio
import json
import os
import subprocess
import sys
import time
from collections import defaultdict
from datetime import date
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from playwright.async_api import async_playwright
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
REPORT = ROOT / "AKS_PHOTO_BG_STAGE_2.md"
REPORT_DIR = ROOT / "reports" / "photo-bg-stage-2"
SCREEN_DIR = REPORT_DIR / "screenshots"
SHEET_DIR = REPORT_DIR / "contact-sheets"
BASE_URL = "http://127.0.0.1:8765/"
TARGET_CATEGORIES = {
    "Процессоры", "Видеокарты", "Материнские платы", "Оперативная память",
    "SSD", "HDD", "Блоки питания", "Корпуса", "Охлаждение"
}
CATEGORY_PAGES = [
    ("Процессоры", "rgw_page_processors.html"),
    ("Видеокарты", "rgw_page_gpus.html"),
    ("Материнские платы", "rgw_page_motherboards.html"),
    ("Оперативная память", "rgw_page_ram.html"),
    ("SSD", "rgw_page_ssd.html"),
    ("HDD", "rgw_page_hdd.html"),
    ("Блоки питания", "rgw_page_power_supplies.html"),
    ("Корпуса", "rgw_page_cases.html"),
    ("Охлаждение", "rgw_page_cooling.html"),
]
VIEWPORTS = {"desktop": {"width": 1366, "height": 768}, "mobile": {"width": 390, "height": 844}}
COMPARE_KEY = "aks_compare_selection_v1"


def read_catalog():
    path = ROOT / "products.json"
    return json.loads(path.read_text(encoding="utf-8"))


def product_category(product):
    return product.get("categoryName") or product.get("category") or ""


def product_refs(product):
    refs = []
    image = product.get("image")
    if isinstance(image, str) and image.strip():
        refs.append(image)
    images = product.get("images")
    if isinstance(images, list):
        refs.extend(x for x in images if isinstance(x, str) and x.strip())
    return list(dict.fromkeys(refs))


def alpha_state(im):
    rgba = im.convert("RGBA")
    alpha = np.asarray(rgba.getchannel("A"), dtype=np.uint8)
    transparent_ratio = float(np.count_nonzero(alpha < 8)) / alpha.size
    corners = [int(alpha[0, 0]), int(alpha[0, -1]), int(alpha[-1, 0]), int(alpha[-1, -1])]
    return rgba, transparent_ratio, corners


def save_webp(rgba, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(path, format="WEBP", lossless=True, method=6, exact=True)


def capture_contact_sheets(products, refs_by_category):
    SHEET_DIR.mkdir(parents=True, exist_ok=True)
    path_to_products = defaultdict(list)
    for product in products:
        for path in product_refs(product):
            path_to_products[path].append(product.get("id", ""))
    cols, cell_w, cell_h, thumb_w, thumb_h = 4, 260, 206, 244, 162
    font = ImageFont.load_default()
    for category, page in CATEGORY_PAGES:
        refs = sorted(refs_by_category.get(category, set()))
        if not refs:
            continue
        rows = (len(refs) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), "#f5f7fb")
        draw = ImageDraw.Draw(sheet)
        for i, rel in enumerate(refs):
            src = ROOT / rel
            x = (i % cols) * cell_w
            y = (i // cols) * cell_h
            if src.exists():
                try:
                    with Image.open(src) as original:
                        rgba = original.convert("RGBA")
                        rgba.thumbnail((thumb_w, thumb_h), Image.Resampling.LANCZOS)
                    preview = Image.new("RGBA", (thumb_w, thumb_h), (245, 247, 251, 255))
                    preview.alpha_composite(rgba, ((thumb_w - rgba.width) // 2, (thumb_h - rgba.height) // 2))
                    sheet.paste(preview.convert("RGB"), (x + 8, y + 4))
                except Exception:
                    draw.rectangle((x + 8, y + 4, x + 8 + thumb_w, y + 4 + thumb_h), fill="#ffdede")
            short = rel.split("/")[-1]
            owner = ",".join(path_to_products[rel][:2])
            label = f"{owner}  {short}"
            draw.text((x + 8, y + thumb_h + 7), label[:44], fill="#263247", font=font)
        safe = page.replace("rgw_page_", "").replace(".html", "")
        out = SHEET_DIR / f"{safe}.jpg"
        sheet.save(out, "JPEG", quality=87, optimize=True)


async def capture_browser_stage(stage_name, sample_product, compare_ids):
    SCREEN_DIR.mkdir(parents=True, exist_ok=True)
    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1"],
        cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )
    failures = []
    checks = []
    try:
        for attempt in range(60):
            try:
                with urlopen(BASE_URL, timeout=2):
                    break
            except Exception:
                time.sleep(1)
        else:
            raise RuntimeError("Local storefront preview did not start")
        async with async_playwright() as playwright:
            browser = await playwright.chromium.launch(headless=True)
            for viewport_name, viewport in VIEWPORTS.items():
                (SCREEN_DIR / stage_name / viewport_name).mkdir(parents=True, exist_ok=True)
                context = await browser.new_context(viewport=viewport, device_scale_factor=1)
                await context.add_init_script(
                    script="localStorage.setItem(" + json.dumps(COMPARE_KEY) + "," +
                    json.dumps(json.dumps({"ids": compare_ids, "category": "Видеокарты"}, ensure_ascii=False)) + ");"
                )
                page = await context.new_page()

                async def visit(route, filename, marker=None):
                    response = await page.goto(BASE_URL + route, wait_until="domcontentloaded", timeout=30000)
                    await page.wait_for_timeout(900)
                    if marker:
                        await page.locator(marker).first.wait_for(state="visible", timeout=15000)
                    if response is None or response.status >= 400:
                        failures.append(f"{stage_name}/{viewport_name}/{route}: HTTP {getattr(response, 'status', 'none')}")
                    await page.screenshot(path=str(SCREEN_DIR / stage_name / viewport_name / filename),
                                          type="jpeg", quality=82, full_page=False)
                    broken = await page.evaluate("""() => [...document.images]
                      .filter(i => i.getBoundingClientRect().width > 0)
                      .filter(i => i.complete && i.naturalWidth === 0)
                      .map(i => i.currentSrc || i.src)""")
                    checks.append({"stage": stage_name, "viewport": viewport_name, "route": route,
                                   "visible_broken_images": broken})
                    if broken:
                        failures.append(f"{stage_name}/{viewport_name}/{route}: {len(broken)} broken visible image(s)")

                for category, route in CATEGORY_PAGES:
                    await visit(route, route.replace(".html", ".jpg"), ".product-card")

                product_route = "product.html?id=" + sample_product
                await visit(product_route, "product-detail.jpg", "#productVisual img[data-gallery-main]")
                try:
                    await page.locator("#productVisual img[data-gallery-main]").click(timeout=6000)
                    await page.locator("#productLightbox.is-open").wait_for(state="visible", timeout=6000)
                    await page.wait_for_timeout(350)
                    await page.screenshot(path=str(SCREEN_DIR / stage_name / viewport_name / "product-gallery.jpg"),
                                          type="jpeg", quality=82, full_page=False)
                    checks.append({"stage": stage_name, "viewport": viewport_name, "route": product_route,
                                   "gallery_open": True})
                except Exception as exc:
                    failures.append(f"{stage_name}/{viewport_name}/{product_route}: gallery did not open ({type(exc).__name__})")

                builder_route = "rgw_page_components.html"
                await page.goto(BASE_URL + builder_route, wait_until="domcontentloaded", timeout=30000)
                await page.wait_for_selector("#builderSteps .builder-row-button", timeout=15000)
                await page.locator("#builderSteps .builder-row-button").first.click()
                await page.locator(".builder-selector-card").first.wait_for(state="visible", timeout=12000)
                await page.wait_for_timeout(350)
                await page.screenshot(path=str(SCREEN_DIR / stage_name / viewport_name / "pc-builder.jpg"),
                                      type="jpeg", quality=82, full_page=False)
                checks.append({"stage": stage_name, "viewport": viewport_name, "route": builder_route,
                               "component_chooser_open": True})

                compare_route = "compare.html"
                await page.goto(BASE_URL + compare_route, wait_until="domcontentloaded", timeout=30000)
                await page.wait_for_timeout(1000)
                try:
                    await page.wait_for_function("document.querySelectorAll('.aks-compare-product-image img').length >= 2", timeout=15000)
                except Exception:
                    pass
                count = await page.locator(".aks-compare-product-image img").count()
                await page.screenshot(path=str(SCREEN_DIR / stage_name / viewport_name / "compare.jpg"),
                                      type="jpeg", quality=82, full_page=False)
                checks.append({"stage": stage_name, "viewport": viewport_name, "route": compare_route,
                               "comparison_products": count})
                if count < 2:
                    failures.append(f"{stage_name}/{viewport_name}/{compare_route}: expected two selected products, found {count}")
                await context.close()
            await browser.close()
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except Exception:
            server.kill()
    return checks, failures


def run():
    products = read_catalog()
    targeted = [p for p in products if product_category(p) in TARGET_CATEGORIES]
    refs_by_category = defaultdict(set)
    all_users = defaultdict(list)
    target_by_path = defaultdict(list)
    for product in products:
        category = product_category(product)
        for rel in product_refs(product):
            all_users[rel].append((product, category))
            if category in TARGET_CATEGORIES:
                refs_by_category[category].add(rel)
                target_by_path[rel].append(product)
    original_target_refs = set(target_by_path)
    no_photo_products = [p for p in targeted if not product_refs(p)]
    changed_files = []
    already_standard = []
    warnings = []
    errors = []
    output_for_path = {}
    shared_copies = {}
    # Keep every non-target reference untouched. None are currently shared, but this also protects future data.
    for rel, users in list(target_by_path.items()):
        outside = [user for user, category in all_users[rel] if category not in TARGET_CATEGORIES]
        if not outside:
            continue
        source = ROOT / rel
        stem, suffix = source.stem, source.suffix
        copied = source.with_name(stem + "-photo-bg-stage-2" + suffix)
        counter = 2
        while copied.exists():
            copied = source.with_name(stem + f"-photo-bg-stage-2-{counter}" + suffix)
            counter += 1
        copied.parent.mkdir(parents=True, exist_ok=True)
        copied.write_bytes(source.read_bytes())
        new_rel = copied.relative_to(ROOT).as_posix()
        shared_copies[rel] = new_rel
        for product in target_by_path[rel]:
            if product.get("image") == rel:
                product["image"] = new_rel
            if isinstance(product.get("images"), list):
                product["images"] = [new_rel if item == rel else item for item in product["images"]]
        target_by_path[new_rel] = target_by_path.pop(rel)
        refs_by_category[product_category(target_by_path[new_rel][0])].discard(rel)
        refs_by_category[product_category(target_by_path[new_rel][0])].add(new_rel)

    compare_ids = [p["id"] for p in targeted if product_category(p) == "Видеокарты" and product_refs(p)][:2]
    sample_product = next((p["id"] for p in targeted if len(product_refs(p)) >= 2), compare_ids[0] if compare_ids else "gpu-001")
    before_checks, before_failures = asyncio.run(capture_browser_stage("before", sample_product, compare_ids))
    session = new_session("u2net")
    paths_to_process = sorted(target_by_path)
    for idx, rel in enumerate(paths_to_process, 1):
        path = ROOT / rel
        if not path.is_file():
            errors.append((rel, "source file missing"))
            continue
        try:
            with Image.open(path) as source:
                source.load()
                rgba, transparent_ratio, corners = alpha_state(source)
                original_size = source.size
                already_cut = transparent_ratio >= 0.01 and sum(v <= 12 for v in corners) >= 2
                if already_cut:
                    if source.format == "WEBP" and source.mode == "RGBA":
                        already_standard.append(rel)
                    else:
                        save_webp(rgba, path)
                        changed_files.append(rel)
                        warnings.append((rel, "transparent source normalized to lossless RGBA WebP"))
                    output_for_path[rel] = "already transparent"
                    continue
                data = path.read_bytes()
            result = remove(
                data, session=session, alpha_matting=True,
                alpha_matting_foreground_threshold=240,
                alpha_matting_background_threshold=10,
                alpha_matting_erode_size=5,
                post_process_mask=True
            )
            with Image.open(BytesIO(result)) as cutout:
                cutout.load()
                rgba = cutout.convert("RGBA")
                if rgba.size != original_size:
                    raise ValueError(f"dimensions changed from {original_size} to {rgba.size}")
            _, foreground_alpha, corners = alpha_state(rgba)
            if foreground_alpha < 0.002:
                raise ValueError(f"no transparent background after cutout: transparent ratio {foreground_alpha:.5f}")
            save_webp(rgba, path)
            changed_files.append(rel)
            output_for_path[rel] = "background removed"
            if foreground_alpha > 0.985:
                warnings.append((rel, f"almost fully transparent foreground ratio={foreground_alpha:.4f}; visually review"))
            if sum(v <= 12 for v in corners) == 0:
                warnings.append((rel, "foreground touches all four corners; visually review"))
        except Exception as exc:
            errors.append((rel, f"{type(exc).__name__}: {exc}"))
        if idx % 25 == 0 or idx == len(paths_to_process):
            print(f"Processed {idx}/{len(paths_to_process)} component photos", flush=True)

    if shared_copies:
        (ROOT / "products.json").write_text(json.dumps(products, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Save contact sheets for all in-scope main and gallery photos after processing.
    capture_contact_sheets(products, refs_by_category)
    # Real browser screenshots on the unmodified and processed local storefront.
    compare_ids = [p["id"] for p in targeted if product_category(p) == "Видеокарты" and product_refs(p)][:2]
    sample_product = next((p["id"] for p in targeted if len(product_refs(p)) >= 2), compare_ids[0] if compare_ids else "gpu-001")
    after_checks, after_failures = asyncio.run(capture_browser_stage("after", sample_product, compare_ids))
    # Validate every remaining referenced in-scope image.
    validation_errors = []
    foreground_extremes = []
    changed_set = set(changed_files)
    for rel in sorted(target_by_path):
        path = ROOT / rel
        if not path.is_file():
            validation_errors.append((rel, "missing after processing"))
            continue
        try:
            with Image.open(path) as im:
                im.load()
                rgba, transparent_ratio, corners = alpha_state(im)
                if im.format != "WEBP" or im.mode != "RGBA":
                    validation_errors.append((rel, f"expected WEBP RGBA; got {im.format} {im.mode}"))
                if transparent_ratio < 0.001:
                    validation_errors.append((rel, f"no transparent pixels: {transparent_ratio:.5f}"))
                if rgba.size != im.size:
                    validation_errors.append((rel, "dimension validation failed"))
                if transparent_ratio > 0.995:
                    foreground_extremes.append((rel, "near-empty foreground"))
        except Exception as exc:
            validation_errors.append((rel, f"{type(exc).__name__}: {exc}"))

    make_report(
        products, targeted, target_by_path, original_target_refs, changed_files,
        already_standard, no_photo_products, warnings, errors + validation_errors,
        foreground_extremes, before_checks + after_checks, before_failures + after_failures,
        shared_copies
    )
    result = {
        "scope_products": len(targeted), "unique_images_checked": len(original_target_refs),
        "backgrounds_processed": len([p for p in changed_files if output_for_path.get(p) == "background removed"]),
        "already_standard": len(already_standard), "no_photo_products": len(no_photo_products),
        "shared_copies": shared_copies, "processing_errors": len(errors),
        "validation_errors": len(validation_errors), "browser_failures": len(before_failures) + len(after_failures),
        "warnings": len(warnings), "report": str(REPORT.relative_to(ROOT))
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if errors or validation_errors or before_failures or after_failures:
        raise SystemExit("Photo background processing or browser validation reported failures")


def make_report(products, targeted, target_by_path, original_refs, changed, standard, no_photo,
                warnings, errors, extremes, browser_checks, browser_failures, shared_copies):
    processed_count = len(changed) - len([path for path, note in warnings if "transparent source normalized" in note])
    cat_by_id = {p.get("id", ""): product_category(p) for p in targeted}
    product_by_id = {p.get("id", ""): p for p in targeted}
    changed_by_product = defaultdict(list)
    for rel in changed:
        for product in target_by_path.get(rel, []):
            changed_by_product[product.get("id", "")].append(rel)
    lines = [
        "# АКС — единый фон фотографий. Этап 2 из 5",
        "",
        "Рабочая ветка: photo-bg-stage-2. Изменения ограничены процессорами, видеокартами, материнскими платами, оперативной памятью, SSD, HDD, блоками питания, корпусами и охлаждением.",
        "",
        f"Дата проверки: {date.today().isoformat()}.",
        "",
        "## Итоги",
        "",
        f"- Проверено уникальных основных и дополнительных фотографий: {len(original_refs)}.",
        f"- Удалён фон и сохранено без потерь в WebP RGBA: {processed_count}.",
        f"- Уже соответствовали прозрачности и формату: {len(standard)}.",
        f"- Общих фотографий с товарами других этапов, требующих отдельной копии: {len(shared_copies)}.",
        f"- Ошибок обработки или проверки: {len(errors)}.",
        f"- Предупреждений для ручного просмотра: {len(warnings) + len(extremes)}.",
        f"- Товаров без исходных фотоссылок: {len(no_photo)}; их данные не изменены.",
        "",
        "Обработанные изображения сохранили исходные размеры и содержимое WebP без повторного JPEG-сжатия. Фон товара в сам файл не добавлялся. CSS, JavaScript, цены, остатки, характеристики, совместимость, ID, SKU и коды 1С не менялись. Поля фотографий в products.json меняются только если исходное изображение разделяется с товарами вне этапа.",
        "",
        "## Изменённые товары и файлы",
        "",
    ]
    if changed_by_product:
        for pid in sorted(changed_by_product):
            product = product_by_id.get(pid, {})
            files = ", ".join(sorted(set(changed_by_product[pid])))
            lines.append(f"- {pid} — {product.get('name', '')}: {files}")
    else:
        lines.append("- Фотографии не потребовали изменения.")
    lines.extend(["", "## Проверки браузером", "",
                  "Для каждой категории сохранены экраны до и после на 1366×768 и 390×844. Дополнительно проверены индивидуальная карточка, открытая галерея, окно выбора детали в конструкторе ПК и сравнение двух видеокарт.",
                  ""])
    for phase in ("before", "after"):
        for viewport in ("desktop", "mobile"):
            for _, route in CATEGORY_PAGES:
                rel = f"reports/photo-bg-stage-2/screenshots/{phase}/{viewport}/{route.replace('.html', '.jpg')}"
                lines.append(f"- {phase} {viewport} {route}: [{route}]({rel})")
            for filename, label in [("product-detail.jpg", "карточка товара"), ("product-gallery.jpg", "галерея"),
                                    ("pc-builder.jpg", "конструктор ПК"), ("compare.jpg", "сравнение")]:
                rel = f"reports/photo-bg-stage-2/screenshots/{phase}/{viewport}/{filename}"
                lines.append(f"- {phase} {viewport} {label}: [{filename}]({rel})")
    lines.extend(["", "## Контактные листы для осмотра", ""])
    for category, page in CATEGORY_PAGES:
        slug = page.replace("rgw_page_", "").replace(".html", "")
        rel = f"reports/photo-bg-stage-2/contact-sheets/{slug}.jpg"
        lines.append(f"- {category}: [{slug}.jpg]({rel})")
    if no_photo:
        lines.extend(["", "## Товары без фотографий в исходном каталоге", ""])
        for product in sorted(no_photo, key=lambda p: p.get("id", "")):
            lines.append(f"- {product.get('id', '')} — {product.get('name', '')}.")
    if warnings or extremes:
        lines.extend(["", "## Предупреждения ручной проверки", ""])
        for path, note in warnings:
            lines.append(f"- {path}: {note}.")
        for path, note in extremes:
            lines.append(f"- {path}: {note}.")
    if errors or browser_failures:
        lines.extend(["", "## Оставшиеся проблемы", ""])
        for path, note in errors:
            lines.append(f"- {path}: {note}.")
        for note in browser_failures:
            lines.append(f"- Браузер: {note}.")
    REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    run()
