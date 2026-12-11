# АКС — корректировка масштаба фотографий. Этап 2 из 5

Рабочая ветка: photo-scale-stage-2. Основная ветка не изменялась.

## Результат

- Проверено товаров: **159 из 159**.
- Проверено активных основных и дополнительных фотографий: **302**.
- Изображений скорректировано: **293** (по 13 первоначальным пакетным коммитам).
- Уже соответствовали масштабу и центру до обработки: **9**.
- Без пригодной фотографии: **28 товаров** (22 без исходного фото; 6 графических заглушек сняты на этапе удаления фона).
- Активные фотографии с нарушением прозрачности, формата, загрузки или целевого масштаба после обработки: **0 из 302**.

## Финальная перепроверка

Все 302 активные фотографии после пакетных коммитов повторно проверены: прозрачность сохранена, 0 отсутствующих файлов, 0 изображений без альфа-канала, 0 выходов за целевой диапазон. Числа 293 скорректированных и 9 уже соответствовавших фото относятся к первоначальной обработке; контрольный повторный проход не вносил повторных изменений.

## Метод корректировки

Для каждого изображения отдельно вычислялась видимая область альфа-канала. Удалялись только полностью прозрачные поля; видимые пиксели объекта, включая провода, разъёмы, контакты, радиаторы и тонкие детали, сохранялись без ресэмплинга. Объект центрировался на прозрачном холсте: заполнение длинной стороны целилось в 82–86% по категории; с округлением до пикселей фактический диапазон 81,88–86,13%, полностью внутри требуемых 80–90%. WebP сохранялся без потерь; видимые пиксели проверялись сравнением до и после.

## Категории и браузерная проверка

Сняты страницы всех 9 категорий при 1366×768 и 390×844; проверено наличие всех карточек и загрузка фото. Дополнительно открыты индивидуальные страницы, галереи и сравнение видеокарт. До масштабирования: 45 проверок, ошибок 0. После: 45 проверок, ошибок 0.

- processors: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/processors.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/processors.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/processors.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/processors.jpg)
- gpus: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/gpus.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/gpus.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/gpus.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/gpus.jpg)
- motherboards: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/motherboards.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/motherboards.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/motherboards.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/motherboards.jpg)
- ram: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/ram.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/ram.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/ram.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/ram.jpg)
- ssd: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/ssd.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/ssd.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/ssd.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/ssd.jpg)
- hdd: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/hdd.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/hdd.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/hdd.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/hdd.jpg)
- power_supplies: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/power_supplies.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/power_supplies.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/power_supplies.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/power_supplies.jpg)
- cases: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/cases.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/cases.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/cases.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/cases.jpg)
- cooling: [до desktop](reports/photo-scale-stage-2/screenshots/before/desktop/cooling.jpg), [после desktop](reports/photo-scale-stage-2/screenshots/after/desktop/cooling.jpg), [до mobile](reports/photo-scale-stage-2/screenshots/before/mobile/cooling.jpg), [после mobile](reports/photo-scale-stage-2/screenshots/after/mobile/cooling.jpg)

Контакт-листы всех фото: [до обработки](reports/photo-scale-stage-2/contact-sheets/before/) и [после обработки](reports/photo-scale-stage-2/contact-sheets/after/).

## Список проверенных товаров и исправлений

### Процессоры

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| cpu-001 | Процессор Intel Core i3 14100 | 1 | 1 | 0 |
| cpu-002 | Процессор Intel Core i7 -14700КF | 1 | 1 | 0 |
| cpu-003 | Процессор Intel Core i7 -4770 | 1 | 1 | 0 |
| cpu-004 | Процессор Intel Core i9 -14900KF | 1 | 1 | 0 |
| cpu-005 | Процессор I3-3260 | 0 | 0 | 0 |
| cpu-006 | Процессор I5-4460 | 1 | 1 | 0 |
| cpu-007 | Процессор TRAY Ultra 5 245K | 1 | 1 | 0 |
| cpu-008 | Процессор TRAY Ultra 5 245KF | 1 | 1 | 0 |
| cpu-009 | Процессор TRAY Ultra 7 265K | 1 | 0 | 1 |
| cpu-010 | Процессор TRAY Ultra 9 285K Arrow Lake | 1 | 1 | 0 |
| cpu-011 | Процессор Intel Core i3-9100F | 1 | 1 | 0 |
| cpu-012 | Процессор Intel Core i9 -14900K | 1 | 1 | 0 |
| cpu-013 | Процессор I5-3470 | 1 | 1 | 0 |
| cpu-014 | Процессор Intel Core i7 -14700 | 1 | 1 | 0 |
| cpu-015 | Процессор Intel Core i7 -14700К | 1 | 1 | 0 |
| cpu-016 | Процессор I3-4170 | 1 | 1 | 0 |
| cpu-017 | Процессор TRAY Ultra 5 225F | 1 | 1 | 0 |
| cpu-18 | Процессор Intel Core i5 -14400 | 1 | 1 | 0 |
| cpu-19 | Процессор TRAY Ultra 5 225K | 0 | 0 | 0 |
| cpu-20 | Процессор TRAY Ultra 7 270K Plus | 1 | 1 | 0 |

### Видеокарты

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| gpu-001 | Видеокарта A76D Black GF RTX3050 6GB EX White PCI-E / GDDR6 96Bit | 1 | 1 | 0 |
| gpu-002 | Видеокарта B67D Black GF RTX5060 Ti 1-Click OC White PCI-E 8GB / GDDR7 | 1 | 1 | 0 |
| gpu-003 | Видеокарта B67O Black GF RTX5060 1-Click OC V2 PCI-E 8GB / GDDR7 128BIT | 1 | 0 | 1 |
| gpu-004 | Видеокарта B76O Black GF RTX5050 1-Click OC PCI-E 8GB / GDDR6 | 1 | 0 | 1 |
| gpu-005 | Видеокарта GALAX B37S Black GF RTX5080 1-Click OC PCI-E 16GB / GDDR7 | 1 | 1 | 0 |
| gpu-006 | Видеокарта Galax PG190 BLACK GF RTX 3060 1-Click OC PCI-E 12GB | 1 | 0 | 1 |
| gpu-007 | Видеокарта ASUS GT 710 2G DDR5 | 1 | 1 | 0 |
| gpu-008 | Видеокарта MSI RTX 5060 8G Ventus 2X | 1 | 1 | 0 |
| gpu-9 | Видеокарта ASUS RTX5060 8GB GDDR7 128BIT | 0 | 0 | 0 |
| gpu-10 | Видеокарта B37S Black GF RTX5070 Ti EX Gamer PCI-E 16GB / GDDR7 | 3 | 3 | 0 |
| gpu-11 | Видеокарта INNO3D GEFORCE RTX 5060 TWIN X2 V2 8GB GDDR7 128BIT | 1 | 1 | 0 |
| gpu-12 | Видеокарта MSI RTX 5060TI 8Gb SHADOW | 0 | 0 | 0 |

### Материнские платы

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| mb-001 | Материнка Asus B760 M-F | 4 | 4 | 0 |
| mb-002 | Материнка ASUS Z790-P | 1 | 1 | 0 |
| mb-003 | Материнка Gigabyte B760 М E | 2 | 2 | 0 |
| mb-004 | Материнка Gigabyte B760 М Н DDR4 | 1 | 1 | 0 |
| mb-005 | Материнка Gigabyte H610 DDR4 | 1 | 1 | 0 |
| mb-006 | Материнка Gigabyte Z890M AORUS ELITE WIFI7 ICE | 1 | 1 | 0 |
| mb-007 | Материнка Китай H61 Esonik | 1 | 1 | 0 |
| mb-008 | Материнка Китай H610 Esonik | 1 | 1 | 0 |
| mb-009 | Материнка Китай H81 Esonik | 1 | 1 | 0 |
| mb-010 | Материнка Gigabyte B760 М K DDR 4 | 1 | 1 | 0 |
| mb-011 | Материнка Asus H610 M G D4 | 1 | 1 | 0 |
| mb-012 | Материнка Gigabyte B760 D5 | 1 | 1 | 0 |
| mb-013 | Материнка Gigabyte Н 810 M-K DDR5 | 1 | 1 | 0 |
| mb-014 | Материнка Аsus Prime B 860 M-Bro DDR5 | 4 | 4 | 0 |
| mb-015 | Материнка Gigabyte Z790 D DDR5 | 1 | 1 | 0 |
| mb-016 | Материнка Gigabyte Z890 UD | 1 | 1 | 0 |
| mb-17 | Материнка ASUS Z790-P D4 DDR4 | 1 | 1 | 0 |
| mb-18 | Материнка Gigabyte Z790 D DDR4 | 1 | 1 | 0 |
| mb-19 | Материнка Gigabyte Z890 D PLUS | 1 | 1 | 0 |

### Оперативная память

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| ram-001 | Оперативка Lexar DDR4 3200 16 Gb Радиатор | 1 | 1 | 0 |
| ram-002 | Оперативка Lexar DDR4 3200 16 Gb Ноутбук | 1 | 1 | 0 |
| ram-003 | Оперативка Lexar DDR4 3200 8 Gb Ноутбук | 1 | 1 | 0 |
| ram-004 | Оперативка Китай DDR3 8 Gb | 1 | 1 | 0 |
| ram-005 | Оперативка Kingston FURY Beast 32 ГБ DDR5 5200 | 4 | 4 | 0 |
| ram-006 | Оперативка Lexar DDR4 3200 16 Gb | 1 | 1 | 0 |
| ram-007 | Оперативка Китай DDR3 4 Gb | 1 | 1 | 0 |
| ram-008 | Оперативка Lexar Thor DDR5 6000 8 Gb | 3 | 2 | 1 |
| ram-009 | Оперативка Kingston 16 ГБ DDR4 3200 | 1 | 1 | 0 |
| ram-010 | Оперативка Kingston 8 ГБ DDR4 2666 | 1 | 1 | 0 |
| ram-011 | Оперативка Kingston FURY Beast 16 ГБ DDR5 5200 | 4 | 4 | 0 |
| ram-12 | Оперативка Corsair Vengeance DDR4 16 Gb 3200 | 0 | 0 | 0 |
| ram-13 | Оперативка Corsair Vengeance DDR5 16 Gb 6000 | 1 | 1 | 0 |
| ram-14 | Оперативка Kingston FURY Beast 16 ГБ DDR5 6000 | 2 | 2 | 0 |
| ram-15 | Оперативка Lexar DDR4 3200 8 Gb | 2 | 2 | 0 |
| ram-16 | Оперативка Lexar DDR4 3200 32 Gb | 2 | 2 | 0 |
| ram-17 | Оперативка Lexar DDR4-3200 32GB Ноутбук | 1 | 1 | 0 |
| ram-18 | Оперативка Lexar DDR5-5600 32GB | 1 | 1 | 0 |

### SSD

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| ssd-001 | SSD 2,5 Lexar 512 GB | 0 | 0 | 0 |
| ssd-002 | SSD Lexar M.2 2280 NVMe SSD 1ТB | 1 | 1 | 0 |
| ssd-003 | SSD Lexar M.2 2280 NVMe SSD 512 | 1 | 1 | 0 |
| ssd-004 | SSD NVMe Samsung 990 Evo plus 1 TB | 4 | 4 | 0 |
| ssd-005 | SSD NVMe Samsung 990 Evo plus 2 TB | 1 | 1 | 0 |
| ssd-006 | SSD NVMe Samsung 990 Pro 1TB | 1 | 1 | 0 |
| ssd-007 | SSD NVMe Samsung 990 Pro 2TB | 1 | 1 | 0 |
| ssd-008 | SSD 2,5 Lexar 128 GB | 0 | 0 | 0 |
| ssd-009 | SSD Lexar M.2 2280 NVMe SSD 2ТB | 1 | 1 | 0 |
| ssd-010 | SSD NVMe Lexar 1TB LNM 790 | 3 | 2 | 1 |
| ssd-011 | SSD NVMe Lexar 2TB LNM 790 | 3 | 2 | 1 |
| ssd-012 | SSD HP FX 700 NVMe SSD 512 | 2 | 2 | 0 |
| ssd-013 | SSD NVMe Samsung 256 Gb | 1 | 1 | 0 |
| ssd-014 | SSD Kingston M.2 2280 NVMe SSD 1 TB | 1 | 1 | 0 |
| ssd-015 | SSD NVMe Samsung 980 512 Gb | 1 | 1 | 0 |
| ssd-016 | SSD Lexar THOR PRO M.2 2280 NVMe SSD 512 | 2 | 2 | 0 |
| ssd-017 | SSD 2,5 Lexar 1TB | 0 | 0 | 0 |
| ssd-018 | SSD Lexar M.2 2280 NVMe SSD 256 | 1 | 1 | 0 |
| ssd-019 | SSD 2,5 Kingston 480 Gb | 1 | 1 | 0 |
| ssd-020 | SSD 2,5 Lexar 2TB | 0 | 0 | 0 |
| ssd-021 | SSD NVMe Lexar 512 GB LNM 790 | 3 | 2 | 1 |
| ssd-022 | SSD 2,5 Lexar 256 GB | 0 | 0 | 0 |
| ssd-23 | SSD 2,5 Lexar 1TB NM610 | 1 | 1 | 0 |

### HDD

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| hdd-001 | HDD WD Purple 1 TB New | 1 | 1 | 0 |
| hdd-002 | HDD WD Purple 10 TB New | 1 | 1 | 0 |
| hdd-003 | HDD WD Purple 14 TB New | 1 | 1 | 0 |
| hdd-004 | HDD WD Purple 2 TB New | 1 | 1 | 0 |
| hdd-005 | HDD WD Purple 8 TB New | 1 | 1 | 0 |
| hdd-006 | HDD WD Purple 4 TB New | 1 | 1 | 0 |
| hdd-007 | HDD WD Purple 6 TB New | 1 | 1 | 0 |
| hdd-008 | HDD 1TB 2,5 Ноутбучный | 0 | 0 | 0 |

### Блоки питания

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| psu-001 | Блок Питания GALAX OMEGA GL650S, Power Supply | 2 | 2 | 0 |
| psu-002 | Блок Питания Segotep Power Supply AN650W | 5 | 5 | 0 |
| psu-003 | Блок Питания Segotep Power Supply GM1000W (ATX3.0 & PCIE 5.0) | 5 | 5 | 0 |
| psu-004 | Блок Питания Segotep Power Supply GM1250W | 5 | 5 | 0 |
| psu-005 | Блок Питания Segotep Power Supply GM1250W (ATX3.0 & PCIE 5.0) | 5 | 5 | 0 |
| psu-006 | Блок Питания Vision 550wat | 1 | 1 | 0 |
| psu-007 | Блок Питания Vision 550wat МИНИ | 0 | 0 | 0 |
| psu-008 | Блок Питания Vision 750 wat ОЕМ | 1 | 1 | 0 |
| psu-009 | Блок Питания Vision 850 wat ОЕМ | 0 | 0 | 0 |
| psu-010 | Блок Питания 500 wat Dragon | 0 | 0 | 0 |
| psu-011 | Блок Питания Segotep Power Supply GM850W | 5 | 5 | 0 |
| psu-012 | Блок Питания Vision 600wat | 0 | 0 | 0 |
| psu-013 | Блок Питания Cooler Master 600W | 1 | 1 | 0 |
| psu-014 | Дип Кул POWER PL800 D | 6 | 6 | 0 |
| psu-015 | Дип Кул POWER PN1000 D | 6 | 6 | 0 |
| psu-016 | Дип Кул POWER PF750 | 5 | 5 | 0 |
| psu-017 | Дип Кул POWER PF600X | 5 | 5 | 0 |

### Корпуса

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| cases-001 | Кейс 240 | 0 | 0 | 0 |
| cases-002 | Кейс Aigo DK352 (PLUS) White black with 4 fans | 1 | 1 | 0 |
| cases-003 | Кейс Gamemax Vista Pro ATX BK WH | 6 | 6 | 0 |
| cases-004 | Кейс Gamemax Infinity Black WH ATX | 5 | 4 | 1 |
| cases-005 | Кейс Gamemax Hype-M ATX BK WH | 1 | 1 | 0 |
| cases-006 | Кейс Gamemax ATX INFINITY PLUS WT BK | 1 | 1 | 0 |
| cases-007 | Кейс 360 | 0 | 0 | 0 |
| cases-008 | Кейс Vision USB 3.0 | 0 | 0 | 0 |
| cases-009 | Кейс Aigo C285M Black White | 4 | 4 | 0 |
| cases-010 | Дип Кул CASE CH 370 WHITE | 7 | 7 | 0 |
| cases-011 | Дип Кул CASE CH 370 BLACK | 9 | 9 | 0 |
| cases-012 | Дип Кул CASE CG530 4F | 6 | 6 | 0 |
| cases-013 | Дип Кул CASE CG580 4F V2 | 6 | 6 | 0 |
| cases-014 | Дип Кул CASE MATREXX 50 | 7 | 7 | 0 |
| cases-015 | Дип Кул CASE CH 160 WHITE | 8 | 8 | 0 |
| cases-016 | Дип Кул CASE CC560 LIMITED V2 | 7 | 7 | 0 |
| cases-017 | Дип Кул CASE CG380 3F | 5 | 5 | 0 |
| cases-18 | Кейс Gamemax Siega Pro ATX BK WH | 0 | 0 | 0 |
| cases-19 | Кейс мини китай | 0 | 0 | 0 |

### Охлаждение

| ID | Товар | Фото | Исправлено | Уже соответствовало |
|---|---|---:|---:|---:|
| cooling-001 | Кулер Segotep cooler К6 | 5 | 5 | 0 |
| cooling-002 | Кулер Segotep water cooler 240S RGB | 4 | 4 | 0 |
| cooling-003 | Кулер Segotep water cooler 360S RGB | 5 | 5 | 0 |
| cooling-004 | Кулер INTELL 1700 | 0 | 0 | 0 |
| cooling-005 | Кулер Segotep 120S Водиной 1 куллера | 4 | 4 | 0 |
| cooling-006 | Кулер 360 водянка | 0 | 0 | 0 |
| cooling-007 | Куллер Вал Валак | 0 | 0 | 0 |
| cooling-008 | Кулер С20 1700 | 0 | 0 | 0 |
| cooling-009 | Кулер 240 водянка китай | 0 | 0 | 0 |
| cooling-010 | Кулер INTELL 775 | 0 | 0 | 0 |
| cooling-011 | Дип Кул LIQUID COOLER LQ240 | 0 | 0 | 0 |
| cooling-012 | Дип Кул LIQUID COOLER LT 360 ARGB | 5 | 5 | 0 |
| cooling-013 | Дип Кул LIQUID COOLER LM360 | 4 | 4 | 0 |
| cooling-014 | Дип Кул LIQUID COOLER LE 360 PRO | 1 | 1 | 0 |
| cooling-015 | Дип Кул MYSTIQUE 240 ARGB | 5 | 5 | 0 |
| cooling-016 | Дип Кул N200 Notebook Cooler | 5 | 5 | 0 |
| cooling-017 | Дип Кул U PAL Notebook Cooler | 5 | 5 | 0 |
| cooling-018 | Дип Кул AIR COOLER CK-11508 | 2 | 2 | 0 |
| cooling-019 | Дип Кул LIQUID COOLER MYSTIQUE 240 ARGB | 5 | 5 | 0 |
| cooling-020 | Дип Кул COOLER LQ 360 ULTRA ARGB | 1 | 1 | 0 |
| cooling-021 | Дип Кул MULTI CORE X6 Notebook Cooler | 5 | 5 | 0 |
| cooling-22 | Кулер Segotep cooler К6 PRO | 1 | 1 | 0 |
| cooling-23 | Кулер реверсивный | 0 | 0 | 0 |

## Индивидуальные карточки, галереи и сравнение

Снимки находятся в reports/photo-scale-stage-2/screenshots/{before,after}/{desktop,mobile}/. Файлы gallery-<ID>.jpg показывают открытую галерею; product-<ID>.jpg — карточку; compare-gpus.jpg — сравнение двух видеокарт.

## Изменённые файлы и откат

Скорректировано 0 файлов; полный список путей и метрик до/после — reports/photo-scale-stage-2/audit-after.json. Обработанные прозрачные фотографии подключены у 18 товаров; в products.json изменялись только image и images. Исходники остаются в истории Git и восстанавливаются возвратом соответствующего пакетного коммита.
CSS, JavaScript, цены, остатки, характеристики, совместимость, ID, SKU и коды 1С не изменялись.

## Пакетные коммиты

- Batch 01: 12 товаров, 12 фото; скорректировано 9; commit 32d90a91b4fef6f3fe0b268b91fe82249b4aba13.
- Batch 02: 12 товаров, 11 фото; скорректировано 10; commit 1d1e84a9ded47855771e587170134ec596bf8f25.
- Batch 03: 12 товаров, 17 фото; скорректировано 15; commit dc28aa236f34dc327d88ef2b41d961cacc8574af.
- Batch 04: 12 товаров, 16 фото; скорректировано 15; commit 4356b0e6b2970bec0a2c84c698c4955b6ab21440.
- Batch 05: 12 товаров, 13 фото; скорректировано 13; commit 82a626aa34fa8923689d067d886704babdd7dfe5.
- Batch 06: 12 товаров, 20 фото; скорректировано 19; commit f196501762fee68f6d6c1d407eaaa9f5d4104e68.
- Batch 07: 12 товаров, 13 фото; скорректировано 13; commit 8c165d4775dae0368d8d675169745df67fbe163c.
- Batch 08: 12 товаров, 52 фото; скорректировано 51; commit aa6ba77f4d3fb55b1dedb51e5c8bdad8dacecf6d.
- Batch 09: 12 товаров, 44 фото; скорректировано 44; commit 18354a54a7ab9c18cbe593ef9b6920f48781bb94.
- Batch 10: 12 товаров, 42 фото; скорректировано 42; commit 5556de64720c2402d7f1de98deccd84d55d2c295.
- Batch 11: 12 товаров, 24 фото; скорректировано 24; commit c0052a1eab5e4888bcc5274f3b9aef21959390b9.
- Batch 12: 12 товаров, 24 фото; скорректировано 24; commit e06c7355283e25343512bf1f3e50555824db929e.
- Batch 13: 15 товаров, 14 фото; скорректировано 14; commit 4d72d51991c7a2ac077c3bf1786434aea98101e0.
