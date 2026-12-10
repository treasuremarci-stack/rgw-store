# АКС — единый фон фотографий. Этап 1 из 5

**Ветка:** `photo-bg-stage-1`
**Основа:** актуальный `main`, коммит `a2d9c6e`
**Область:** ноутбуки, мониторы, моноблоки; готовые системные блоки и серверы проверены на наличие карточек.

## Результат

Проверено 56 карточек назначенных категорий и 91 ссылка на основное/дополнительное фото. В каталоге обнаружено 42 фото ноутбуков, 26 фото мониторов и 23 фото моноблоков.

| Показатель | Результат |
|---|---:|
| Фото со ссылками в каталоге | 91 |
| Обработано в этом этапе | 47 (21 фото ноутбуков, 26 фото мониторов) |
| Уже имели прозрачный фон и оставлены без повторной обработки | 44 |
| Файлы с прозрачным фоном после обработки | 91 из 91 |
| Изображения после обработки | 47 WebP, холст 1000 × 1000 px |
| Карточки товаров с изменёнными фото | 37 |

Для прозрачных фотографий оставлены исходные ссылки в `products.json`; сами товары, идентификаторы, SKU, цены, остатки, характеристики и категории не менялись. Основные и дополнительные ракурсы обрабатывались отдельно. Изображения без корректного фона не переобрабатывались повторно. Белые корпуса и рамки мониторов остались непрозрачными.

## Неустранённые проблемы

- **mono-002 — Моноблок HP 290**: в каталоге нет ссылки ни на основное, ни на дополнительное фото. Для создания достоверного изображения нужны точная модель/исходное фото; неподтверждённые фото не добавлялись.
- **monitors-2 — Монитор 27 ASUS TUF GAMING**: в каталоге нет ссылки ни на основное, ни на дополнительное фото. Для создания достоверного изображения нужны точная модель/исходное фото; неподтверждённые фото не добавлялись.
- **monitors-25 — Монитор 27 HKC**: в каталоге нет ссылки ни на основное, ни на дополнительное фото. Для создания достоверного изображения нужны точная модель/исходное фото; неподтверждённые фото не добавлялись.

Карточек готовых системных блоков и серверов в `products.json` нет. Найдены только аксессуары «Полка серверный шкаф…» в категории сетевых аксессуаров; они не относятся к серверам и не изменялись. Категории не создавались.

Повреждённый файл `images/products/monitors-8/main.webp` восстановлен из предыдущей версии Git и обработан; теперь это читаемый WebP с alpha-каналом. После восстановления среди 91 существующей ссылки на фото битых файлов не осталось.

## Изменённые товары и файлы

- **laptop-011 — MSI CROSSHAIR 16 AI**: `assets/products/laptop-011/angle-clean.webp`, `assets/products/laptop-011/back-clean.webp`, `assets/products/laptop-011/detail-clean.webp`
- **monitors-1 — Монитор 34 AOC CU34G10X curved**: `images/products/monitors-1/main.webp`
- **monitors-3 — Монитор 19 DAHUA DHI-LM19-A200 FHD FHD**: `images/products/monitors-3/main.webp`
- **monitors-4 — Монитор 24 HP S5 524SW FHD**: `images/products/monitors-4/main.webp`
- **monitors-5 — Монитор 24 HP V24v G5 FHD Display**: `images/products/monitors-5/main.webp`
- **monitors-6 — Монитор 22 M22F**: `images/products/monitors-6/main.webp`
- **monitors-7 — Монитор 27 Philips 27E2N1100 IPS 120HZ**: `images/products/monitors-7/main.webp`
- **monitors-8 — Монитор 34 Philips 34B2U3600C-93 curved**: `images/products/monitors-8/main.webp`
- **monitors-9 — Монитор 24 SHARP LC-24LE155M**: `images/products/monitors-9/main.webp`
- **monitors-10 — Монитор 24 Philips 24E2N1100 IPS 120HZ**: `images/products/monitors-10/main.webp`
- **monitors-11 — Монитор HP MONITOR P34HC G4 WQHD USB-C**: `images/products/monitors-11/main.webp`
- **monitors-12 — Монитор LENOVO Legion R27fc-30**: `images/products/monitors-12/main.webp`
- **monitors-13 — Монитор LENOVO Legion R27Qc-30**: `images/products/monitors-13/main.webp`
- **monitors-14 — Монитор 24 RedMi 1A 23.8 P24FBB-RA 1080P 100Hz**: `images/products/monitors-14/main.webp`
- **monitors-15 — Монитор 27 RedMi 27 X27A 1080p 120Hz**: `images/products/monitors-15/main.webp`
- **monitors-16 — Монитор 34 RedMi G34WQ 2026**: `images/products/monitors-16/main.webp`
- **monitors-17 — Монитор 27 RedMi G27U 2024**: `images/products/monitors-17/main.webp`
- **monitors-18 — Монитор 24 RedMi G25 1080p 200Hz 1ms FastIPS HDR400**: `images/products/monitors-18/main.webp`
- **monitors-19 — Монитор 27 RedMi G27Q 320HZ**: `images/products/monitors-19/main.webp`
- **monitors-20 — Монитор 27 RedMi G27Q 240Hz 2026**: `images/products/monitors-20/main.webp`
- **monitors-21 — Монитор 27 RedMi G pro 27U 2025miniled 4k 160Hz**: `images/products/monitors-21/main.webp`
- **monitors-22 — Монитор 27 RedMi mini-led G PRO 27Q**: `images/products/monitors-22/main.webp`
- **monitors-23 — Монитор 24 RedMi G24Q 2026**: `images/products/monitors-23/main.webp`
- **monitors-24 — Монитор 24 DELL E2423H-60.5CM-23.8 - 3YR**: `images/products/monitors-24/main.webp`
- **monitors-26 — Монитор 24 PHILIPS 242M8**: `images/products/monitors-26/main.webp`
- **monitors-27 — Монитор 24 АОС 24B36HE**: `images/products/monitors-27/main.webp`
- **monitors-28 — Монитор 27 Philips 27E2N1110L IPS 120HZ**: `images/products/monitors-28/main.webp`
- **laptop-13 — Ноутбук ASUS TUF FA608UP-A16.R95070 R9-270 32GB 1TB RTX 5070 8GB FHD W11 HOME JAEGAR GRAY 16**: `images/products/laptop-13/main.webp`
- **laptop-14 — Ноутбук DELL ALIENWARE LDA15260-7823BLK-PUS CORE 7-240H 16GB 512GB RTX 4050 6GB FHD 2K STORAGE BLACK**: `images/products/laptop-14/main.webp`
- **laptop-15 — Ноутбук DELL LDB06250-7144BLU-PUS 2in1 ULTRA 7-256V 16GB 1TB TOUCH 2K FHD+ WVA W11 ICE BLUE 16"**: `images/products/laptop-15/main.webp`
- **laptop-16 — Ноутбук DELL LDC15250-7427BLK-PUS i7-1355U 16GB 512GB FHD TOUCH 2K W11 CARBON BLACK 15.6"**: `images/products/laptop-16/main.webp`
- **laptop-17 — Ноутбук HP OMNIBOOK 3 16-AS0023DX X FLIP 2-in-1 ULTRA 7-256V 16GB 1TB TOUCH 2K W11 FHD IPS W11 ECLIP**: `images/products/laptop-17/01.webp`, `images/products/laptop-17/02.webp`
- **laptop-18 — Ноутбук HP OMNIBOOK 3 16-BU007DX ULTRA 7 255U 16GB 512GB IPS TOUCH W11 MICA SILVER 16**: `images/products/laptop-18/01.webp`, `images/products/laptop-18/02.webp`, `images/products/laptop-18/03.webp`
- **laptop-19 — Ноутбук HP OMNIBOOK 3 16-BU0305DX ULTRA 5 225U 8GB 512GB IPS TOUCH 2K WUXGA IPS MICA W11 SILVER 16"**: `images/products/laptop-19/01.webp`, `images/products/laptop-19/02.webp`, `images/products/laptop-19/03.webp`, `images/products/laptop-19/04.webp`
- **laptop-20 — Ноутбук HP OMNIBOOK 3 16-BU0315DX ULTRA 5 225U 16GB 512GB WUXGA IPS TOUCH 2K W11 MICA SILVER 16"**: `images/products/laptop-20/main.webp`, `images/products/laptop-20/02.webp`
- **laptop-21 — Ноутбук HP OMNIBOOK 3 17-DG0107DX ULTRA 7-255U 16GB 512GB FHD IPS BACKLIT W11 MICA SILVER 17.3**: `images/products/laptop-21/main.webp`
- **laptop-22 — Ноутбук HP VICTUS 15-FA2115NIA CORE 7-240H 16GB 1TB RTX 5060 8GB FHD IPS MICA SILVER DOS 15.6**: `images/products/laptop-22/02.webp`, `images/products/laptop-22/03.webp`

## Скриншоты контактных листов

Это листы фотографий каталога до и после обработки. Они позволяют сравнить прозрачность, сохранение белых деталей и масштаб. Исходный лист мониторов не содержит `monitors-8`: его файл до восстановления был повреждён.

| Категория | До | После |
|---|---|---|
| Ноутбуки | [Открыть](screenshots/before-laptops.jpg) | [Открыть](screenshots/after-laptops.jpg) |
| Мониторы | [Открыть](screenshots/before-monitors.jpg) | [Открыть](screenshots/after-monitors.jpg) |
| Моноблоки | [Открыть](screenshots/before-monoblocks.jpg) | [Открыть](screenshots/after-monoblocks.jpg) |

## Проверки и ограничения

- Все 91 ссылки на изображения каталога проверены: файлы читаются как WebP, alpha-канал содержит полностью прозрачные пиксели.
- Все 47 обработанных файлов приведены к холсту 1000 × 1000 px; пропорции сохраняются, фон прозрачный.
- Пути изображений и JSON-поля товаров не менялись; CSS, JS, цены, остатки, характеристики и интеграция Supabase/1С не затрагивались.
- Облачный браузер запретил доступ к локальному предпросмотру рабочей ветки. Поэтому фактическая проверка страниц каталога/товара в браузере на desktop/mobile, лупы и галереи не выполнена; приложены только контактные листы фото.
- Генеративная вырезка может немного изменить мелкие пиксели исходного рендера. Проверка выполнена визуально по контактным листам; побитовое совпадение исходных фото не гарантируется.
- `AGENTS.md`, `PROJECT_PLAN.md` и `PROJECT_STATUS.md` не изменялись, как указано в запросе для параллельных этапов.

## Сводка файлов

Ветка остаётся отдельной; изменения не сливались с `main`. Всего обработано **47** файлов изображений и добавлен этот отчёт вместе со скриншотами контактных листов.
