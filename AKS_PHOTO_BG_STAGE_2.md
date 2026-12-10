# АКС — единый фон фотографий. Этап 2 из 5

Рабочая ветка: photo-bg-stage-2. Изменения ограничены процессорами, видеокартами, материнскими платами, оперативной памятью, SSD, HDD, блоками питания, корпусами и охлаждением.

Дата проверки: 2026-12-10.

## Итоги

- Проверено уникальных исходных фото-ссылок: 332; после ручного аудита в каталоге осталось 302 пригодные фото-ссылки.
- Удалён фон и сохранено в WebP RGBA без потерь: 178 файлов, из них 174 остаются подключёнными к товарам.
- Уже соответствовали визуальному стандарту: 128 фото.
- 30 непригодных фото-ссылок исключены из карточек и галерей.
- Общих фотографий с товарами других этапов, требующих отдельной копии: 0.
- Ошибок обработки и видимых ошибок загрузки после повторной браузерной проверки: 0.
- Неразрешённых визуальных проблем среди подключённых фотографий: 0.
- Без пригодной фотографии товара после проверки: 28 товаров (22 без исходных фото и 6 с графическими заглушками).

Обработанные изображения сохранили исходные размеры; фон товара в файл не добавлялся. В products.json изменены только поля image и images у 18 товаров этапа 2. В rgw_page_ssd.html и rgw_page_cooling.html у пяти карточек заменены только элементы фото на штатные заглушки, чтобы статическая разметка не показывала снятые ссылки. Исходные медиафайлы сохранены в Git. CSS, JavaScript, цены, остатки, характеристики, совместимость, ID, SKU и коды 1С не менялись.

## Файлы с удалённым фоном

Всего обработано 178 файлов. Четыре изображения cooling-011 после удаления фона оказались только логотипами DeepCool и были исключены из галереи; 174 обработанных фотографии товаров остаются подключёнными.

- cases-002 — Кейс Aigo DK352 (PLUS) White black with 4 fans: images/products/cases-002/main.webp
- cases-003 — Кейс Gamemax Vista Pro ATX BK WH: images/products/cases-003/angle.webp, images/products/cases-003/back.webp, images/products/cases-003/front.webp, images/products/cases-003/interior.webp, images/products/cases-003/main.webp, images/products/cases-003/side.webp
- cases-006 — Кейс Gamemax ATX INFINITY PLUS WT BK: images/products/cases-006/main.webp
- cases-009 — Кейс Aigo C285M Black White: images/products/cases-009/angle.webp, images/products/cases-009/front.webp, images/products/cases-009/interior.webp, images/products/cases-009/main.webp
- cases-010 — Дип Кул CASE CH 370 WHITE: images/products/cases-010/01.webp, images/products/cases-010/02.webp, images/products/cases-010/03.webp, images/products/cases-010/04.webp, images/products/cases-010/main.webp
- cases-011 — Дип Кул CASE CH 370 BLACK: images/products/cases-011/01.webp, images/products/cases-011/02.webp, images/products/cases-011/03.webp, images/products/cases-011/04.webp, images/products/cases-011/main.webp
- cases-012 — Дип Кул CASE CG530 4F: images/products/cases-012/01.webp, images/products/cases-012/02.webp, images/products/cases-012/03.webp, images/products/cases-012/04.webp, images/products/cases-012/main.webp
- cases-013 — Дип Кул CASE CG580 4F V2: images/products/cases-013/main.webp
- cases-014 — Дип Кул CASE MATREXX 50: images/products/cases-014/01.webp, images/products/cases-014/02.webp, images/products/cases-014/03.webp, images/products/cases-014/04.webp, images/products/cases-014/main.webp
- cases-015 — Дип Кул CASE CH 160 WHITE: images/products/cases-015/01.webp, images/products/cases-015/02.webp, images/products/cases-015/03.webp, images/products/cases-015/main.webp
- cases-016 — Дип Кул CASE CC560 LIMITED V2: images/products/cases-016/01.webp, images/products/cases-016/02.webp, images/products/cases-016/03.webp, images/products/cases-016/04.webp, images/products/cases-016/main.webp
- cases-017 — Дип Кул CASE CG380 3F: images/products/cases-017/main.webp
- cooling-001 — Кулер Segotep cooler К6: images/products/cooling-001/01.webp, images/products/cooling-001/02.webp, images/products/cooling-001/03.webp, images/products/cooling-001/04.webp, images/products/cooling-001/main.webp
- cooling-002 — Кулер Segotep water cooler 240S RGB: images/products/cooling-002/01.webp, images/products/cooling-002/02.webp, images/products/cooling-002/03.webp, images/products/cooling-002/main.webp
- cooling-003 — Кулер Segotep water cooler 360S RGB: images/products/cooling-003/01.webp, images/products/cooling-003/02.webp, images/products/cooling-003/03.webp, images/products/cooling-003/04.webp, images/products/cooling-003/main.webp
- cooling-005 — Кулер Segotep 120S Водиной 1 куллера: images/products/cooling-005/01.webp, images/products/cooling-005/02.webp, images/products/cooling-005/03.webp, images/products/cooling-005/main.webp
- cooling-011 — Дип Кул LIQUID COOLER LQ240: images/products/cooling-011/01.webp, images/products/cooling-011/02.webp, images/products/cooling-011/03.webp, images/products/cooling-011/main.webp (после проверки все четыре ссылки сняты: изображения содержали только логотип).
- cooling-012 — Дип Кул LIQUID COOLER LT 360 ARGB: images/products/cooling-012/01.webp, images/products/cooling-012/02.webp, images/products/cooling-012/03.webp, images/products/cooling-012/04.webp, images/products/cooling-012/main.webp
- cooling-013 — Дип Кул LIQUID COOLER LM360: images/products/cooling-013/01.webp, images/products/cooling-013/02.webp, images/products/cooling-013/03.webp, images/products/cooling-013/main.webp
- cooling-015 — Дип Кул MYSTIQUE 240 ARGB: images/products/cooling-015/01.webp, images/products/cooling-015/02.webp, images/products/cooling-015/03.webp, images/products/cooling-015/04.webp, images/products/cooling-015/main.webp
- cooling-016 — Дип Кул N200 Notebook Cooler: images/products/cooling-016/01.webp, images/products/cooling-016/02.webp, images/products/cooling-016/03.webp, images/products/cooling-016/04.webp, images/products/cooling-016/main.webp
- cooling-017 — Дип Кул U PAL Notebook Cooler: images/products/cooling-017/01.webp, images/products/cooling-017/02.webp, images/products/cooling-017/03.webp, images/products/cooling-017/04.webp, images/products/cooling-017/main.webp
- cooling-018 — Дип Кул AIR COOLER CK-11508: images/products/cooling-018/01.webp, images/products/cooling-018/main.webp
- cooling-019 — Дип Кул LIQUID COOLER MYSTIQUE 240 ARGB: images/products/cooling-019/01.webp, images/products/cooling-019/02.webp, images/products/cooling-019/03.webp, images/products/cooling-019/04.webp, images/products/cooling-019/main.webp
- cooling-020 — Дип Кул COOLER LQ 360 ULTRA ARGB: images/products/cooling-020/main.webp
- cooling-021 — Дип Кул MULTI CORE X6 Notebook Cooler: images/products/cooling-021/01.webp, images/products/cooling-021/02.webp, images/products/cooling-021/03.webp, images/products/cooling-021/04.webp, images/products/cooling-021/main.webp
- cooling-22 — Кулер Segotep cooler К6 PRO: images/products/cooling-22/main.webp
- cpu-18 — Процессор Intel Core i5 -14400: images/products/cpu-18/main.webp
- cpu-20 — Процессор TRAY Ultra 7 270K Plus: images/products/cpu-20/main.webp
- gpu-10 — Видеокарта B37S Black GF RTX5070 Ti EX Gamer PCI-E 16GB / GDDR7: images/products/gpu-10/02.webp, images/products/gpu-10/03.webp, images/products/gpu-10/main.webp
- gpu-11 — Видеокарта INNO3D GEFORCE RTX 5060 TWIN X2 V2 8GB GDDR7 128BIT: images/products/gpu-11/main.webp
- mb-17 — Материнка ASUS Z790-P D4 DDR4: images/products/mb-17/main.webp
- mb-18 — Материнка Gigabyte Z790 D DDR4: images/products/mb-18/main.webp
- mb-19 — Материнка Gigabyte Z890 D PLUS: images/products/mb-19/main.webp
- psu-001 — Блок Питания GALAX OMEGA GL650S, Power Supply: images/products/psu-001/main.webp
- psu-002 — Блок Питания Segotep Power Supply AN650W: images/products/psu-002/01.webp, images/products/psu-002/02.webp, images/products/psu-002/03.webp, images/products/psu-002/04.webp, images/products/psu-002/main.webp
- psu-014 — Дип Кул POWER PL800 D: images/products/psu-014/01.webp, images/products/psu-014/02.webp, images/products/psu-014/03.webp, images/products/psu-014/04.webp, images/products/psu-014/05.webp, images/products/psu-014/main.webp
- psu-015 — Дип Кул POWER PN1000 D: images/products/psu-015/01.webp, images/products/psu-015/02.webp, images/products/psu-015/03.webp, images/products/psu-015/04.webp, images/products/psu-015/05.webp, images/products/psu-015/main.webp
- psu-016 — Дип Кул POWER PF750: images/products/psu-016/01.webp, images/products/psu-016/02.webp, images/products/psu-016/03.webp, images/products/psu-016/04.webp, images/products/psu-016/main.webp
- psu-017 — Дип Кул POWER PF600X: images/products/psu-017/01.webp, images/products/psu-017/02.webp, images/products/psu-017/03.webp, images/products/psu-017/04.webp, images/products/psu-017/main.webp
- ram-005 — Оперативка Kingston FURY Beast 32 ГБ DDR5 5200: images/products/ram-005/01.webp, images/products/ram-005/02.webp, images/products/ram-005/03.webp, images/products/ram-005/main.webp
- ram-008 — Оперативка Lexar Thor DDR5 6000 8 Gb: images/products/ram-008/01.webp, images/products/ram-008/02.webp, images/products/ram-008/03.webp
- ram-011 — Оперативка Kingston FURY Beast 16 ГБ DDR5 5200: images/products/ram-011/01.webp, images/products/ram-011/02.webp, images/products/ram-011/03.webp, images/products/ram-011/main.webp
- ram-13 — Оперативка Corsair Vengeance DDR5 16 Gb 6000: images/products/ram-13/main.webp
- ram-14 — Оперативка Kingston FURY Beast 16 ГБ DDR5 6000: images/products/ram-14/02.webp, images/products/ram-14/main.webp
- ram-15 — Оперативка Lexar DDR4 3200 8 Gb: images/products/ram-15/02.webp, images/products/ram-15/main.webp
- ram-16 — Оперативка Lexar DDR4 3200 32 Gb: images/products/ram-16/02.webp, images/products/ram-16/main.webp
- ram-17 — Оперативка Lexar DDR4-3200 32GB Ноутбук: images/products/ram-17/main.webp
- ram-18 — Оперативка Lexar DDR5-5600 32GB: images/products/ram-18/main.webp
- ssd-004 — SSD NVMe Samsung 990 Evo plus 1 TB: images/products/ssd-004/01.webp, images/products/ssd-004/02.webp, images/products/ssd-004/03.webp, images/products/ssd-004/main.webp
- ssd-007 — SSD NVMe Samsung 990 Pro 2TB: images/products/ssd-007/main.webp
- ssd-010 — SSD NVMe Lexar 1TB LNM 790: images/products/ssd-010/01.webp, images/products/ssd-010/02.webp, images/products/ssd-010/03.webp
- ssd-011 — SSD NVMe Lexar 2TB LNM 790: images/products/ssd-011/01.webp, images/products/ssd-011/02.webp, images/products/ssd-011/03.webp
- ssd-012 — SSD HP FX 700 NVMe SSD 512: images/products/ssd-012/01.webp, images/products/ssd-012/main.webp
- ssd-016 — SSD Lexar THOR PRO M.2 2280 NVMe SSD 512: images/products/ssd-016/01.webp
- ssd-021 — SSD NVMe Lexar 512 GB LNM 790: images/products/ssd-021/01.webp, images/products/ssd-021/02.webp, images/products/ssd-021/03.webp
- ssd-23 — SSD 2,5 Lexar 1TB NM610: images/products/ssd-23/main.webp

## Проверки браузером

Для каждой категории сохранены экраны до и после на 1366×768 и 390×844. Дополнительно проверены индивидуальная карточка, открытая галерея, окно выбора детали в конструкторе ПК и сравнение двух видеокарт.

- before desktop rgw_page_processors.html: [rgw_page_processors.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_processors.jpg)
- before desktop rgw_page_gpus.html: [rgw_page_gpus.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_gpus.jpg)
- before desktop rgw_page_motherboards.html: [rgw_page_motherboards.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_motherboards.jpg)
- before desktop rgw_page_ram.html: [rgw_page_ram.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_ram.jpg)
- before desktop rgw_page_ssd.html: [rgw_page_ssd.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_ssd.jpg)
- before desktop rgw_page_hdd.html: [rgw_page_hdd.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_hdd.jpg)
- before desktop rgw_page_power_supplies.html: [rgw_page_power_supplies.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_power_supplies.jpg)
- before desktop rgw_page_cases.html: [rgw_page_cases.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_cases.jpg)
- before desktop rgw_page_cooling.html: [rgw_page_cooling.html](reports/photo-bg-stage-2/screenshots/before/desktop/rgw_page_cooling.jpg)
- before desktop карточка товара: [product-detail.jpg](reports/photo-bg-stage-2/screenshots/before/desktop/product-detail.jpg)
- before desktop галерея: [product-gallery.jpg](reports/photo-bg-stage-2/screenshots/before/desktop/product-gallery.jpg)
- before desktop конструктор ПК: [pc-builder.jpg](reports/photo-bg-stage-2/screenshots/before/desktop/pc-builder.jpg)
- before desktop сравнение: [compare.jpg](reports/photo-bg-stage-2/screenshots/before/desktop/compare.jpg)
- before mobile rgw_page_processors.html: [rgw_page_processors.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_processors.jpg)
- before mobile rgw_page_gpus.html: [rgw_page_gpus.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_gpus.jpg)
- before mobile rgw_page_motherboards.html: [rgw_page_motherboards.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_motherboards.jpg)
- before mobile rgw_page_ram.html: [rgw_page_ram.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_ram.jpg)
- before mobile rgw_page_ssd.html: [rgw_page_ssd.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_ssd.jpg)
- before mobile rgw_page_hdd.html: [rgw_page_hdd.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_hdd.jpg)
- before mobile rgw_page_power_supplies.html: [rgw_page_power_supplies.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_power_supplies.jpg)
- before mobile rgw_page_cases.html: [rgw_page_cases.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_cases.jpg)
- before mobile rgw_page_cooling.html: [rgw_page_cooling.html](reports/photo-bg-stage-2/screenshots/before/mobile/rgw_page_cooling.jpg)
- before mobile карточка товара: [product-detail.jpg](reports/photo-bg-stage-2/screenshots/before/mobile/product-detail.jpg)
- before mobile галерея: [product-gallery.jpg](reports/photo-bg-stage-2/screenshots/before/mobile/product-gallery.jpg)
- before mobile конструктор ПК: [pc-builder.jpg](reports/photo-bg-stage-2/screenshots/before/mobile/pc-builder.jpg)
- before mobile сравнение: [compare.jpg](reports/photo-bg-stage-2/screenshots/before/mobile/compare.jpg)
- after desktop rgw_page_processors.html: [rgw_page_processors.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_processors.jpg)
- after desktop rgw_page_gpus.html: [rgw_page_gpus.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_gpus.jpg)
- after desktop rgw_page_motherboards.html: [rgw_page_motherboards.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_motherboards.jpg)
- after desktop rgw_page_ram.html: [rgw_page_ram.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_ram.jpg)
- after desktop rgw_page_ssd.html: [rgw_page_ssd.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_ssd.jpg)
- after desktop rgw_page_hdd.html: [rgw_page_hdd.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_hdd.jpg)
- after desktop rgw_page_power_supplies.html: [rgw_page_power_supplies.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_power_supplies.jpg)
- after desktop rgw_page_cases.html: [rgw_page_cases.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_cases.jpg)
- after desktop rgw_page_cooling.html: [rgw_page_cooling.html](reports/photo-bg-stage-2/screenshots/after/desktop/rgw_page_cooling.jpg)
- after desktop карточка товара: [product-detail.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-detail.jpg)
- after desktop галерея: [product-gallery.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-gallery.jpg)
- after desktop конструктор ПК: [pc-builder.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/pc-builder.jpg)
- after desktop сравнение: [compare.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/compare.jpg)
- after mobile rgw_page_processors.html: [rgw_page_processors.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_processors.jpg)
- after mobile rgw_page_gpus.html: [rgw_page_gpus.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_gpus.jpg)
- after mobile rgw_page_motherboards.html: [rgw_page_motherboards.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_motherboards.jpg)
- after mobile rgw_page_ram.html: [rgw_page_ram.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_ram.jpg)
- after mobile rgw_page_ssd.html: [rgw_page_ssd.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_ssd.jpg)
- after mobile rgw_page_hdd.html: [rgw_page_hdd.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_hdd.jpg)
- after mobile rgw_page_power_supplies.html: [rgw_page_power_supplies.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_power_supplies.jpg)
- after mobile rgw_page_cases.html: [rgw_page_cases.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_cases.jpg)
- after mobile rgw_page_cooling.html: [rgw_page_cooling.html](reports/photo-bg-stage-2/screenshots/after/mobile/rgw_page_cooling.jpg)
- after mobile карточка товара: [product-detail.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/product-detail.jpg)
- after mobile галерея: [product-gallery.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/product-gallery.jpg)
- after mobile конструктор ПК: [pc-builder.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/pc-builder.jpg)
- after mobile сравнение: [compare.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/compare.jpg)

## Контактные листы для осмотра

- Процессоры: [processors.jpg](reports/photo-bg-stage-2/contact-sheets/processors.jpg)
- Видеокарты: [gpus.jpg](reports/photo-bg-stage-2/contact-sheets/gpus.jpg)
- Материнские платы: [motherboards.jpg](reports/photo-bg-stage-2/contact-sheets/motherboards.jpg)
- Оперативная память: [ram.jpg](reports/photo-bg-stage-2/contact-sheets/ram.jpg)
- SSD: [ssd.jpg](reports/photo-bg-stage-2/contact-sheets/ssd.jpg)
- HDD: [hdd.jpg](reports/photo-bg-stage-2/contact-sheets/hdd.jpg)
- Блоки питания: [power_supplies.jpg](reports/photo-bg-stage-2/contact-sheets/power_supplies.jpg)
- Корпуса: [cases.jpg](reports/photo-bg-stage-2/contact-sheets/cases.jpg)
- Охлаждение: [cooling.jpg](reports/photo-bg-stage-2/contact-sheets/cooling.jpg)

## Товары без пригодных фотографий товара

В каталоге осталось 28 таких товаров: 22 изначально не имели фотоссылок; у шести вместо фото были только графические заглушки, ссылки на которые сняты. Список ниже.

- cases-001 — Кейс 240.
- cases-007 — Кейс 360.
- cases-008 — Кейс Vision USB 3.0.
- cases-18 — Кейс Gamemax Siega Pro ATX BK WH.
- cases-19 — Кейс мини китай.
- cooling-004 — Кулер INTELL 1700.
- cooling-006 — Кулер 360 водянка.
- cooling-007 — Куллер Вал Валак.
- cooling-008 — Кулер С20 1700.
- cooling-009 — Кулер 240 водянка китай.
- cooling-010 — Кулер INTELL 775.
- cooling-23 — Кулер реверсивный.
- cpu-005 — Процессор I3-3260.
- cpu-19 — Процессор TRAY Ultra 5 225K.
- gpu-12 — Видеокарта MSI RTX 5060TI 8Gb SHADOW.
- gpu-9 — Видеокарта ASUS RTX5060 8GB GDDR7 128BIT.
- hdd-008 — HDD 1TB 2,5 Ноутбучный.
- psu-007 — Блок Питания Vision 550wat МИНИ.
- psu-009 — Блок Питания Vision 850 wat ОЕМ.
- psu-010 — Блок Питания 500 wat Dragon.
- psu-012 — Блок Питания Vision 600wat.
- ram-12 — Оперативка Corsair Vengeance DDR4 16 Gb 3200.
- ssd-001 — SSD 2,5 Lexar 512 GB (в исходнике был общий логотип, не накопитель).
- ssd-008 — SSD 2,5 Lexar 128 GB (в исходнике был общий логотип, не накопитель).
- ssd-017 — SSD 2,5 Lexar 1TB (в исходнике был общий логотип, не накопитель).
- ssd-020 — SSD 2,5 Lexar 2TB (в исходнике был общий логотип, не накопитель).
- ssd-022 — SSD 2,5 Lexar 256 GB (в исходнике был логотип Lexar вместо накопителя).
- cooling-011 — Дип Кул LIQUID COOLER LQ240 (все исходники содержали только логотип).

## Ручной аудит источников и исключённые ссылки

Повторно просмотрены контактные листы девяти категорий и все автоматические флаги; при ручной сверке добавлены ещё пять непригодных ссылок. Все 30 ссылок ниже исключены из карточек/галерей, потому что это логотипы или рекламная графика, а не фото товара. Файлы сохранены в репозитории для отката; активных ссылок на них нет.

- `images/products/case-001/angle.webp`, `images/products/case-001/detail.webp`, `images/products/case-001/top.webp` — логотипные плитки DeepCool.
- `images/products/case-002/angle.webp`, `images/products/case-006/angle.webp` — пустой кадр/одна тень.
- `images/products/case-003/angle.webp`, `images/products/case-003/detail.webp`, `images/products/case-003/rear.webp`, `images/products/case-003/top.webp` — тёмные рекламные прямоугольники и логотипные плитки.
- `images/products/case-005/angle.webp`, `images/products/case-005/detail.webp`, `images/products/case-005/top.webp` — логотипы и элементы интерфейса.
- `images/products/case-007/angle.webp`, `images/products/case-008/angle.webp` — тёмный рекламный фон сливался с корпусом; другие чистые фото этих корпусов оставлены.
- `images/products/case-007/rear.webp`, `images/products/case-007/top.webp` — логотипные плитки DeepCool на светлых прямоугольниках.
- `images/products/ssd-001/main.webp`, `images/products/ssd-008/main.webp`, `images/products/ssd-017/main.webp`, `images/products/ssd-020/main.webp`, `images/products/ssd-022/main.webp` — логотипная заглушка Lexar вместо SSD.
- `images/products/ssd-007/01.webp` — белая рекламная композиция; отдельное чистое фото SSD остаётся главным.
- `images/products/ssd-010/02.webp`, `images/products/ssd-011/02.webp`, `images/products/ssd-021/02.webp` — синие рекламные карточки характеристик/скорости; основные фото дисков оставлены.
- `images/products/ram-008/03.webp` — отдельная рекламная плитка Intel XMP/AMD EXPO без фото памяти; чистые фото модуля оставлены.
- `images/products/cooling-011/main.webp`, `images/products/cooling-011/01.webp`, `images/products/cooling-011/02.webp`, `images/products/cooling-011/03.webp` — только логотип DeepCool, без системы охлаждения.

Ссылки изменены только у товаров: cases-010, cases-011, cases-012, cases-014, cases-015, cases-016, cases-017, ram-008, ssd-001, ssd-007, ssd-008, ssd-010, ssd-011, ssd-017, ssd-020, ssd-021, ssd-022 и cooling-011. Для четырёх товаров Lexar и cooling-011 подходящих фото в исходных файлах нет; вымышленные изображения не добавлялись.

## Повторная браузерная проверка

Проверены девять категорий в Chromium на размерах 1366×768 и 390×844, карточки товаров, полноэкранная галерея, конструктор ПК и сравнение. Отдельно перепроверены карточки SSD без реального фото и охлаждение cooling-011, у которого ссылки на логотипы удалены. В проверенных страницах нет сломанных видимых изображений.

Дополнительные снимки карточек и галерей после очистки:

- SSD без пригодной фотографии, компьютер: [product-detail-ssd-001.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-detail-ssd-001.jpg), мобильный: [product-detail-ssd-001.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/product-detail-ssd-001.jpg)
- Охлаждение без пригодной фотографии, компьютер: [product-detail-cooling-011.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-detail-cooling-011.jpg), мобильный: [product-detail-cooling-011.jpg](reports/photo-bg-stage-2/screenshots/after/mobile/product-detail-cooling-011.jpg)
- Галерея корпуса CH 370 WHITE после удаления неверных кадров: [product-gallery-cases-010.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-gallery-cases-010.jpg)
- Галерея Samsung 990 Pro 2TB после удаления рекламного полотна: [product-gallery-ssd-007.jpg](reports/photo-bg-stage-2/screenshots/after/desktop/product-gallery-ssd-007.jpg)

## Контактные листы

Контактные листы обновлены после очистки и содержат 302 фотографии, оставшихся подключёнными к товарам.
