# АКС — корректировка масштаба фотографий, этап 1 из 5

Дата проверки: 11 декабря 2026 г.  
Рабочая ветка: [`photo-scale-stage-1`](https://github.com/treasuremarci-stack/rgw-store/tree/photo-scale-stage-1)  
Исходная `main`: `a919efa1e19be0fee27c7cddf2a682441c8ff24a`

## Итог

- Проверены все **56 записей каталога** в назначенной группе: 22 ноутбука, 28 мониторов и 6 моноблоков.
- Для 53 товаров с изображениями индивидуально переформатированы **91 файл WebP**. Изменялись только прозрачные поля и посадка изображения в файле; имена и пути сохранены.
- У трёх записей не было файла фотографии: `mono-002`, `monitors-2`, `monitors-25`. Фотографии для них не создавались и не подменялись заглушками.
- Готовых системных блоков и серверов в товарных записях сайта не найдено. Серверные шкафы и корпуса ПК не относятся к этой задаче и не изменялись.
- `products.json`, CSS, JavaScript, характеристики, цены, остатки, идентификаторы и коды 1С не менялись. Все 91 изображение сохранили прозрачность.

## Как проверялись и менялись изображения

Карточки категорий и индивидуальные страницы просмотрены в Chromium на десктопном и мобильном размерах. Для товаров с галереей открыты и проверены все доступные кадры. В каждом изображении отдельно определялись границы непрозрачного содержимого и свободные поля; затем товар центрировался и помещался на прозрачное полотно с индивидуальными полями. Масштаб подбирался с учётом формы, ракурса и деталей товара; одинаковое увеличение ко всем изображениям не применялось. Ориентир заполнения длинной стороны — примерно 81–86%. Товар не обрезался и пропорции сохранялись.

## Проверка страниц

- В категориях отображаются 22 ноутбука, 28 мониторов и 5 моноблоков; горизонтальной прокрутки страницы на проверенных размерах нет.
- Проверены 56 адресов карточек товаров на компьютере и телефоне. На страницах с исходными фото изображения загружались; неисправных путей в этих 53 записях не найдено.
- Проверены все 91 доступный кадр галерей, включая дополнительные ракурсы.
- Записи без фото: `mono-002` (также отсутствует в сетке страницы моноблоков), `monitors-2` и `monitors-25`. Эти существующие пробелы не исправлялись, поскольку этап касается масштаба уже имеющихся фотографий.

## Скриншоты до и после

Снимки сделаны в браузере на исходной и обработанной версиях проекта. Контактные листы показывают карточки категории и карточки товаров; ниже приложены отдельные экраны основных категорий на компьютере и телефоне.

### Карточки товаров

![Карточки до, десктоп](screenshots/photo-scale-stage-1/cards-before-desktop.webp)

![Карточки после, десктоп](screenshots/photo-scale-stage-1/cards-after-desktop.webp)

![Карточки до, телефон](screenshots/photo-scale-stage-1/cards-before-mobile.webp)

![Карточки после, телефон](screenshots/photo-scale-stage-1/cards-after-mobile.webp)

### Индивидуальные страницы товаров

![Страницы товаров до, десктоп](screenshots/photo-scale-stage-1/product-pages-before-desktop.webp)

![Страницы товаров после, десктоп](screenshots/photo-scale-stage-1/product-pages-after-desktop.webp)

![Страницы товаров до, телефон](screenshots/photo-scale-stage-1/product-pages-before-mobile.webp)

![Страницы товаров после, телефон](screenshots/photo-scale-stage-1/product-pages-after-mobile.webp)

### Скриншоты категорий

| Категория | Компьютер: до / после | Телефон: до / после |
|---|---|---|
| Ноутбуки | [До](screenshots/photo-scale-stage-1/category-before-laptops-desktop.webp) · [После](screenshots/photo-scale-stage-1/category-after-laptops-desktop.webp) | [До](screenshots/photo-scale-stage-1/category-before-laptops-mobile.webp) · [После](screenshots/photo-scale-stage-1/category-after-laptops-mobile.webp) |
| Мониторы | [До](screenshots/photo-scale-stage-1/category-before-monitors-desktop.webp) · [После](screenshots/photo-scale-stage-1/category-after-monitors-desktop.webp) | [До](screenshots/photo-scale-stage-1/category-before-monitors-mobile.webp) · [После](screenshots/photo-scale-stage-1/category-after-monitors-mobile.webp) |
| Моноблоки | [До](screenshots/photo-scale-stage-1/category-before-monoblocks-desktop.webp) · [После](screenshots/photo-scale-stage-1/category-after-monoblocks-desktop.webp) | [До](screenshots/photo-scale-stage-1/category-before-monoblocks-mobile.webp) · [После](screenshots/photo-scale-stage-1/category-after-monoblocks-mobile.webp) |

## Все проверенные товары

Число в столбце «Фото» — количество уникальных файлов, вошедших в обработку. Ноль означает, что у записи нет файла фотографии.

| ID | Название | Фото |
|---|---|---:|
| `laptop-001` | ACER ASPIRE GO 15 AG15-42P-R917 | 1 |
| `laptop-002` | ASUS ROG STRIX G815LM-IS96 | 1 |
| `laptop-003` | ASUS VIVOBOOK X1504VA-BQ4172 | 4 |
| `laptop-004` | LENOVO LEGION 5i | 2 |
| `laptop-005` | LENOVO IP SLIM3 15IRH10 | 1 |
| `laptop-006` | HP VICTUS 15-FA2120NIA | 1 |
| `laptop-007` | HP PROBOOK 450 G10 | 3 |
| `laptop-008` | HP 15-FD0183WM | 1 |
| `laptop-009` | DELL LDC15250-5434BLK-PUS | 1 |
| `laptop-010` | ASUS VIVOBOOK GO E1504FA | 3 |
| `laptop-011` | MSI CROSSHAIR 16 AI | 4 |
| `laptop-012` | LENOVO IP SLIM 3i | 2 |
| `mono-001` | Моноблок HP 200 G4 AIO | 6 |
| `mono-002` | Моноблок HP 290 | 0 |
| `mono-003` | Моноблок HP AIO 27-CR0008L | 3 |
| `mono-004` | Моноблок Lenovo IdeaCentre 27IRH9 | 4 |
| `mono-005` | Моноблок Lenovo IdeaCentre 27IRH9 | 5 |
| `mono-006` | Моноблок MSI Pro AP272P AIO 27 | 5 |
| `monitors-1` | Монитор 34 AOC CU34G10X curved | 1 |
| `monitors-2` | Монитор 27 ASUS TUF GAMING | 0 |
| `monitors-3` | Монитор 19 DAHUA DHI-LM19-A200 FHD FHD | 1 |
| `monitors-4` | Монитор 24 HP S5 524SW FHD | 1 |
| `monitors-5` | Монитор 24 HP V24v G5 FHD Display | 1 |
| `monitors-6` | Монитор 22 M22F | 1 |
| `monitors-7` | Монитор 27 Philips 27E2N1100 IPS 120HZ | 1 |
| `monitors-8` | Монитор 34 Philips 34B2U3600C-93 curved | 1 |
| `monitors-9` | Монитор 24 SHARP LC-24LE155M | 1 |
| `monitors-10` | Монитор 24 Philips 24E2N1100 IPS 120HZ | 1 |
| `monitors-11` | Монитор HP MONITOR P34HC G4 WQHD USB-C | 1 |
| `monitors-12` | Монитор LENOVO Legion R27fc-30 | 1 |
| `monitors-13` | Монитор LENOVO Legion R27Qc-30 | 1 |
| `monitors-14` | Монитор 24 RedMi 1A 23.8 P24FBB-RA 1080P 100Hz | 1 |
| `monitors-15` | Монитор 27 RedMi 27 X27A 1080p 120Hz | 1 |
| `monitors-16` | Монитор 34 RedMi G34WQ 2026 | 1 |
| `monitors-17` | Монитор 27 RedMi G27U 2024 | 1 |
| `monitors-18` | Монитор 24 RedMi G25 1080p 200Hz 1ms FastIPS HDR400 | 1 |
| `monitors-19` | Монитор 27 RedMi G27Q 320HZ | 1 |
| `monitors-20` | Монитор 27 RedMi G27Q 240Hz 2026 | 1 |
| `monitors-21` | Монитор 27 RedMi G pro 27U 2025miniled 4k 160Hz | 1 |
| `monitors-22` | Монитор 27 RedMi mini-led G PRO 27Q | 1 |
| `monitors-23` | Монитор 24 RedMi G24Q 2026 | 1 |
| `monitors-24` | Монитор 24 DELL E2423H-60.5CM-23.8 - 3YR | 1 |
| `monitors-25` | Монитор 27 HKC | 0 |
| `monitors-26` | Монитор 24 PHILIPS 242M8 | 1 |
| `monitors-27` | Монитор 24 АОС 24B36HE | 1 |
| `monitors-28` | Монитор 27 Philips 27E2N1110L IPS 120HZ | 1 |
| `laptop-13` | Ноутбук ASUS TUF FA608UP-A16.R95070 R9-270 32GB 1TB RTX 5070 8GB FHD W11 HOME JAEGAR GRAY 16 | 1 |
| `laptop-14` | Ноутбук DELL ALIENWARE LDA15260-7823BLK-PUS CORE 7-240H 16GB 512GB RTX 4050 6GB FHD 2K STORAGE BLACK | 1 |
| `laptop-15` | Ноутбук DELL LDB06250-7144BLU-PUS 2in1 ULTRA 7-256V 16GB 1TB TOUCH 2K FHD+ WVA W11 ICE BLUE 16" | 1 |
| `laptop-16` | Ноутбук DELL LDC15250-7427BLK-PUS i7-1355U 16GB 512GB FHD TOUCH 2K W11 CARBON BLACK 15.6" | 1 |
| `laptop-17` | Ноутбук HP OMNIBOOK 3 16-AS0023DX X FLIP 2-in-1 ULTRA 7-256V 16GB 1TB TOUCH 2K W11 FHD IPS W11 ECLIP | 2 |
| `laptop-18` | Ноутбук HP OMNIBOOK 3 16-BU007DX ULTRA 7 255U 16GB 512GB IPS TOUCH W11 MICA SILVER 16 | 3 |
| `laptop-19` | Ноутбук HP OMNIBOOK 3 16-BU0305DX ULTRA 5 225U 8GB 512GB IPS TOUCH 2K WUXGA IPS MICA W11 SILVER 16" | 4 |
| `laptop-20` | Ноутбук HP OMNIBOOK 3 16-BU0315DX ULTRA 5 225U 16GB 512GB WUXGA IPS TOUCH 2K W11 MICA SILVER 16" | 2 |
| `laptop-21` | Ноутбук HP OMNIBOOK 3 17-DG0107DX ULTRA 7-255U 16GB 512GB FHD IPS BACKLIT W11 MICA SILVER 17.3 | 1 |
| `laptop-22` | Ноутбук HP VICTUS 15-FA2115NIA CORE 7-240H 16GB 1TB RTX 5060 8GB FHD IPS MICA SILVER DOS 15.6 | 2 |

## Партии и коммиты

| Партия | Состав | Файлов | Коммит |
|---|---|---:|---|
| 1 | `laptop-001`–`laptop-008`, `monitors-1`–`monitors-6` | 19 | [`352f61d`](https://github.com/treasuremarci-stack/rgw-store/commit/352f61d237291001870923bba307ba614a709074) |
| 2 | `laptop-13`–`laptop-22`, `mono-001`–`mono-004` | 31 | [`9ba8262`](https://github.com/treasuremarci-stack/rgw-store/commit/9ba82622f40676d82fefbb726c58b819a06ccd37) |
| 3 | `mono-005`–`mono-006`, `monitors-7`–`monitors-18` | 22 | [`02c4641`](https://github.com/treasuremarci-stack/rgw-store/commit/02c46419bff302d5aab67781eccacb23907b6d46) |
| 4 | `laptop-009`–`laptop-012`, `monitors-19`–`monitors-28` | 19 | [`83afdf9`](https://github.com/treasuremarci-stack/rgw-store/commit/83afdf90b58ac3e612b54aeb5920ba8c33dbc545) |

Работа ограничена отдельной веткой `photo-scale-stage-1`; слияние с `main` не выполнялось.
