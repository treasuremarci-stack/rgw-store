# АКС — единый фон фотографий, этап 3 из 5

**Ветка:** `photo-bg-stage-3`
**База:** `main` на момент начала работы, `a2d9c6e6ade0a6fdd89cea4d52a474e69653c865`

## Результат

Проверены фотографии всех товаров назначенной группы. Удалены непрозрачные белые и посторонние фоны, продукты сохранены в прозрачном WebP (качество изображения 95, качество альфа-канала 100). Сохранены исходные пропорции и размеры полотен; объект выровнен по центру и приведён к единому масштабу внутри обработанной группы. Фон карточки товара в сами файлы не добавлялся.

| Проверка | Результат |
|---|---:|
| Товаров в области этапа | 138 |
| Товаров с фотографиями | 114 |
| Проверенных и обработанных файлов изображения | 140 |
| Фотографий с альфа-прозрачностью после обработки | 140 |
| Повреждённых ссылок на фото в целевых товарах | 0 |
| Путей к фото, использующихся товарами вне этапа | 0 |
| Изменений в `products.json` | нет |

Все исходные изображения были непрозрачными; уже прозрачные фото повторно не обрабатывались. Характеристики, цены, остатки, ID, SKU и коды 1С не изменялись.

## Инвентаризация по категориям

| Категория | Товаров | С фото | Обработано файлов |
|---|---:|---:|---:|
| Переходники | 5 | 5 | 6 |
| Сумки и рюкзаки | 20 | 6 | 6 |
| Кабели | 3 | 2 | 2 |
| DVD-приводы | 2 | 0 | 0 |
| Внешние HDD/SSD | 16 | 15 | 15 |
| Флешки | 12 | 12 | 12 |
| Наушники | 10 | 10 | 16 |
| Клавиатуры | 20 | 20 | 21 |
| Карты памяти | 5 | 5 | 5 |
| Мыши | 21 | 21 | 36 |
| Прочие аксессуары | 9 | 3 | 3 |
| Колонки | 4 | 4 | 5 |
| USB-хабы | 8 | 8 | 8 |
| Веб-камеры | 3 | 3 | 5 |

## Отсутствующие фотографии

У перечисленных товаров в исходном каталоге не было файлов основного или дополнительного изображения. Новые фото не добавлялись, поскольку в рамках этого этапа задача ограничена обработкой существующих изображений.

| ID | Товар | Категория |
|---|---|---|
| `acc-bags-1` | Сумка Jeep 15,6 | Сумки и рюкзаки |
| `acc-bags-2` | Сумка Lucky Bat | Сумки и рюкзаки |
| `acc-bags-3` | Сумка Рюкзак Бончи | Сумки и рюкзаки |
| `acc-bags-4` | Сумка Сафед Сиех китай | Сумки и рюкзаки |
| `acc-bags-5` | Сумка EPOL 15.6 | Сумки и рюкзаки |
| `acc-bags-11` | Сумка MQ Sports Travel Backpack | Сумки и рюкзаки |
| `acc-bags-12` | Сумка DPark 15,6 Замш сабз-сафед сиех | Сумки и рюкзаки |
| `acc-bags-13` | Сумка Кожа Коричневый | Сумки и рюкзаки |
| `acc-bags-14` | Сумка DPark кормашка Сиех | Сумки и рюкзаки |
| `acc-bags-15` | Сумка Рюкзак Sun Earth Cиех Серый | Сумки и рюкзаки |
| `acc-bags-16` | Сумка Рюкзак Sanwa | Сумки и рюкзаки |
| `acc-bags-17` | Сумка TANJIEZHE Commuter backpack | Сумки и рюкзаки |
| `acc-bags-19` | Сумка MQ Lingge Geometry Backpack | Сумки и рюкзаки |
| `acc-bags-20` | Сумка Розовый Черный Гулоби Сиех | Сумки и рюкзаки |
| `acc-dvd_drives-1` | External USB DVD/RW drive | DVD-приводы |
| `acc-dvd_drives-2` | ДВД | DVD-приводы |
| `acc-external_storage-16` | HDD TRANSCEND HDD 2Tb | Внешние HDD/SSD |
| `acc-other_accessories-1` | Бокс НДД WD Seagate Toshiba | Прочие аксессуары |
| `acc-other_accessories-2` | DVD Планка барои SSD | Прочие аксессуары |
| `acc-other_accessories-3` | Коврик 80*30 | Прочие аксессуары |
| `acc-other_accessories-4` | Коврик 90*40 | Прочие аксессуары |
| `acc-other_accessories-5` | Коврик Х88 | Прочие аксессуары |
| `acc-other_accessories-10` | Коврик | Прочие аксессуары |
| `acc-cables-4` | Кабель Принтер 1,5 | Кабели |

Отдельных товаров категорий «Микрофоны» и «Геймпады» в каталоге не найдено. Все четыре коврика находятся в «Прочих аксессуарах» и не имеют фотографий.

## Изменённые товары и файлы

В таблицах перечислены все товары с имеющимися изображениями и все 140 изменённых путей.

### Переходники

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-adapters-1` | Бейсус WKQX000301 Lite Series Ethernet Adapter Type-C to RJ45 LAN Port (1000Mbps) Black | `images/products/acc-adapters-1/main.webp` |
| `acc-adapters-2` | Куди Cudy UE10C USB-C to Ethernet Adapter | `images/products/acc-adapters-2/main.webp`<br>`images/products/wifi-14/main.webp` |
| `acc-adapters-3` | Куди Cudy UE25C | `images/products/acc-adapters-3/main.webp` |
| `acc-adapters-4` | Куди Cudy UE10A USB-A to Ethernet Adapter | `images/products/acc-adapters-4/main.webp` |
| `acc-adapters-5` | Куди Cudy UE25A USB-A to 2.5G Ethernet Adapter | `images/products/acc-adapters-5/main.webp` |

### Сумки и рюкзаки

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-bags-6` | Сумка 90fen Vitality College Casual Backpack red | `images/products/acc-bags-6/main.webp` |
| `acc-bags-7` | Сумка 90fen Vitality College Casual Backpack beige | `images/products/acc-bags-7/main.webp` |
| `acc-bags-8` | Сумка 90fen Vitality College Casual Backpack yellow | `images/products/acc-bags-8/main.webp` |
| `acc-bags-9` | Сумка 90fen Grinder Oxford casual backpack | `images/products/acc-bags-9/main.webp` |
| `acc-bags-10` | Сумка Xiaomi 90Fen Waterproof Commuting Bag | `images/products/acc-bags-10/main.webp` |
| `acc-bags-18` | Сумка 90fen All Weather Urban Functional Backpack | `images/products/acc-bags-18/main.webp` |

### Кабели

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-cables-1` | Кабель P10381400111-00 Baseus Dynamic 4 Fast Charging Data Cable USB-C to USB-C 100W 1m | `images/products/acc-cables-1/main.webp` |
| `acc-cables-2` | Бейсус P10377706213-00 Silky One-for-Three Fast Charging Cable USB-C to M+L+C 100W 1.5m | `images/products/acc-cables-2/main.webp` |

### Внешние HDD/SSD

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-external_storage-1` | HDD 2Tb Toshiba Canvio Basics | `images/products/acc-external_storage-1/main.webp` |
| `acc-external_storage-2` | HDD 1Tb Toshiba Canvio Basics | `images/products/acc-external_storage-2/main.webp` |
| `acc-external_storage-3` | HDD WD My Book 8Tb | `images/products/acc-external_storage-3/main.webp` |
| `acc-external_storage-4` | HDD Seagate Expansion 1Tb | `images/products/acc-external_storage-4/main.webp` |
| `acc-external_storage-5` | HDD Seagate Expansion 2Tb | `images/products/acc-external_storage-5/main.webp` |
| `acc-external_storage-6` | HDD Seagate Expansion 4Tb | `images/products/acc-external_storage-6/main.webp` |
| `acc-external_storage-7` | HDD WD My Passport 2Tb | `images/products/acc-external_storage-7/main.webp` |
| `acc-external_storage-8` | SSD Lexar 512GB SL260 Air Portable | `images/products/acc-external_storage-8/main.webp` |
| `acc-external_storage-9` | SSD Lexar 1TB SL260 Air Portable | `images/products/acc-external_storage-9/main.webp` |
| `acc-external_storage-10` | SSD Lexar 2TB SL300 Air Portable | `images/products/acc-external_storage-10/main.webp` |
| `acc-external_storage-11` | HDD 4Tb Toshiba Canvio Basics | `images/products/acc-external_storage-11/main.webp` |
| `acc-external_storage-12` | HDD WD My Passport 4TB | `images/products/acc-external_storage-12/main.webp` |
| `acc-external_storage-13` | SSD Lexar 1TB SL300 Air Portable | `images/products/acc-external_storage-13/main.webp` |
| `acc-external_storage-14` | HDD WD My Passport 5Tb | `images/products/acc-external_storage-14/main.webp` |
| `acc-external_storage-15` | HDD Seagate OneTouch with HUB 8Tb USB3.0 + 2-port USB3.0 hub | `images/products/acc-external_storage-15/main.webp` |

### Флешки

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-flash_drives-1` | SANDISK 16GB Wireless Flash Drive | `images/products/acc-flash_drives-1/main.webp` |
| `acc-flash_drives-2` | Флешка 64GB Lexar JumpDrive D400 USB 3.0 | `images/products/acc-flash_drives-2/main.webp` |
| `acc-flash_drives-3` | Флешка 128 GB ADATA USB 3.0 | `images/products/acc-flash_drives-3/main.webp` |
| `acc-flash_drives-4` | Флешка Usb 3.0 Samsung 128 GB | `images/products/acc-flash_drives-4/main.webp` |
| `acc-flash_drives-5` | Флешка Sandisk 32 GB микро | `images/products/acc-flash_drives-5/main.webp` |
| `acc-flash_drives-6` | Флешка 32 GB Lexar JumpDrive D400 USB 3.0 | `images/products/acc-flash_drives-6/main.webp` |
| `acc-flash_drives-7` | Флешка 256 GB Lexar JumpDrive D400 USB 3.0 | `images/products/acc-flash_drives-7/main.webp` |
| `acc-flash_drives-8` | Флешка 128 GB Lexar JumpDrive D400 USB 3.0 | `images/products/acc-flash_drives-8/main.webp` |
| `acc-flash_drives-9` | Флешка 128 GB Lexar JumpDrive V100 USB 3.0 | `images/products/acc-flash_drives-9/main.webp` |
| `acc-flash_drives-10` | Флешка 256 GB Lexar JumpDrive Dual Drive D400 USB 3.0 | `images/products/acc-flash_drives-10/main.webp` |
| `acc-flash_drives-11` | Флешка 64 GB Lexar JumpDrive V100 USB 3.0 | `images/products/acc-flash_drives-11/main.webp` |
| `acc-flash_drives-12` | Флешка 64 GB Lexar JumpDrive V400 USB 3.0 | `images/products/acc-flash_drives-12/main.webp` |

### Наушники

| ID | Товар | Обработанные файлы |
|---|---|---|
| `headphones-1` | Наушники Dialog M251 | `images/products/headphones-1/main.webp` |
| `headphones-2` | Наушники Logitech Headset G 331 | `images/products/headphones-2/main.webp` |
| `headphones-3` | Наушники LOGITECH Stereo Headset H 110 | `images/products/headphones-3/main.webp` |
| `headphones-4` | Наушники NGTD020202 Baseus Bowie D05 Wireless Headphones Creamy-white | `images/products/headphones-4/main.webp` |
| `headphones-5` | Наушники LOGITECH Stereo Headset Н 390 | `images/products/headphones-5/main.webp` |
| `headphones-6` | Наушники Logitech USB Headset Н 340 | `images/products/headphones-6/main.webp` |
| `headphones-7` | Наушники A00050402113-00 Baseus Bowie H1i Noise-Cancellation Wireless Headphones Cluster Black | `images/products/headphones-7/main.webp` |
| `headphones-8` | Бейсус A00050800211-00 AeQur GH02 Gaming Wireless Headphones Moon White | `images/products/headphones-8/01.webp`<br>`images/products/headphones-8/02.webp`<br>`images/products/headphones-8/03.webp`<br>`images/products/headphones-8/04.webp` |
| `headphones-9` | Бейсус A00079500113-00 Bass 15 Clip Open-Ear True Wireless Earphones Cluster Black | `images/products/headphones-9/main.webp` |
| `headphones-10` | Наушники LOGITECH Stereo Headset H 111 | `images/products/headphones-10/main.webp`<br>`images/products/headphones-10/02.webp`<br>`images/products/headphones-10/03.webp`<br>`images/products/headphones-10/04.webp` |

### Клавиатуры

| ID | Товар | Обработанные файлы |
|---|---|---|
| `keyboards-1` | Клавиатура Mechanical Gaming RGB KM-L112BK | `images/products/keyboards-1/main.webp` |
| `keyboards-2` | Клавиатура Logitech Keyboard K 120 | `images/products/keyboards-2/main.webp` |
| `keyboards-3` | Клавиатура Logitech Keyboard МK 245 | `images/products/keyboards-3/main.webp` |
| `keyboards-4` | Клавиатура Logitech Keyboard МK 275 | `images/products/keyboards-4/main.webp` |
| `keyboards-5` | Клавиатура Logitech Keyboard МK 295 | `images/products/keyboards-5/main.webp` |
| `keyboards-6` | Клавиатура Logitech Keyboard МK 470 | `images/products/keyboards-6/main.webp` |
| `keyboards-7` | Клавиатура Logitech Keyboard МK 540 | `images/products/keyboards-7/main.webp` |
| `keyboards-8` | Клавиатура LuxeMate 100 (Black, USB) RU | `images/products/keyboards-8/main.webp` |
| `keyboards-9` | Клавиатура Logitech Keyboard МK 270 | `images/products/keyboards-9/main.webp` |
| `keyboards-10` | Клавиатура Logitech Keyboard МK 345 | `images/products/keyboards-10/main.webp` |
| `keyboards-11` | Клавиатура Logitech Keyboard МK 850 | `images/products/keyboards-11/main.webp` |
| `keyboards-12` | Клавиатура Logitech Keyboard МK 220 | `images/products/keyboards-12/main.webp` |
| `keyboards-13` | Клавиатура Exegate EX296104RUS Комплект беспроводной MK280 (кл.104кл+мышь 1000dpi 3кн | `images/products/keyboards-13/main.webp` |
| `keyboards-14` | Клавиатура Exegate EX295304RUS Комплект беспроводной + мышь оптическая MK-210 | `images/products/keyboards-14/main.webp` |
| `keyboards-15` | Клавиатура Gaming RGB KM-110BK | `images/products/keyboards-15/main.webp` |
| `keyboards-16` | Клавиатура Logitech Keyboard МK 235 | `images/products/keyboards-16/main.webp` |
| `keyboards-17` | Клавиатура Exegate EX287139RUS Комплект проводной MK120 104кл+мышь 1000 3кн | `images/products/keyboards-17/main.webp` |
| `keyboards-18` | Клавиатура Exegate EX286220RUS Комплект беспроводной MK240 (кл.115кл+мышь800/1200 4кн | `images/products/keyboards-18/main.webp` |
| `keyboards-19` | Клавиатура MERCURY KB-6800 KB 6900, MM, ENG | `images/products/keyboards-19/main.webp`<br>`images/products/keyboards-19/02.webp` |
| `keyboards-20` | Клавиатура Exegate EX287402RUS Комплект беспроводной MK330 (кл.104кл+мышь 1000 3кн | `images/products/keyboards-20/main.webp` |

### Карты памяти

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-memory_cards-1` | Карта памяти 128Gb MicroSD Lexar High-Performance 633x | `images/products/acc-memory_cards-1/main.webp` |
| `acc-memory_cards-2` | Карта памяти 32Gb MicroSD Lexar High-Performance 633x | `images/products/acc-memory_cards-2/main.webp` |
| `acc-memory_cards-3` | Карта памяти 64Gb MicroSD Lexar High-Performance 633x | `images/products/acc-memory_cards-3/main.webp` |
| `acc-memory_cards-4` | Карта Памяти 256 Gb Lexar High-Performance 1066x microSDXC | `images/products/acc-memory_cards-4/main.webp` |
| `acc-memory_cards-5` | Карта памяти 256 Gb MicroSD Lexar High-Performance 633x | `images/products/acc-memory_cards-5/main.webp` |

### Мыши

| ID | Товар | Обработанные файлы |
|---|---|---|
| `mice-1` | Мышка GENIUS Ergo 500 | `images/products/mice-1/main.webp` |
| `mice-2` | Мышка GENIUS NX-MICRO RETRACTABLE BL | `images/products/mice-2/main.webp` |
| `mice-3` | Мышка LOGITECH Wireless M 196 | `images/products/mice-3/main.webp`<br>`images/products/mice-3/02.webp`<br>`images/products/mice-3/03.webp`<br>`images/products/mice-3/04.webp` |
| `mice-4` | Мышка LOGITECH Wireless M 330 | `images/products/mice-4/main.webp` |
| `mice-5` | Мышка LOGITECH Wireless M 650 | `images/products/mice-5/main.webp` |
| `mice-6` | Мышка LOGITECH Wireless M575s | `images/products/mice-6/main.webp` |
| `mice-7` | Мышка LOGITECH Wireless M705 | `images/products/mice-7/main.webp` |
| `mice-8` | Мышка LOGITECH Wireless M187 | `images/products/mice-8/main.webp` |
| `mice-9` | Мышка MERCURY MX-1500, OPTICAL MOUSE | `images/products/mice-9/main.webp` |
| `mice-10` | Мышка GALAX SLIDER-03, Gaming mouse, Optical, 7 buttons, 3325 | `images/products/mice-10/main.webp` |
| `mice-11` | Мышка LOGITECH Wireless M 280 | `images/products/mice-11/main.webp` |
| `mice-12` | Мышка LOGITECH Pebble | `images/products/mice-12/main.webp` |
| `mice-13` | Мышка LOGITECH Wireless M 170 | `images/products/mice-13/main.webp` |
| `mice-14` | Мышка LOGITECH Wireless M235 | `images/products/mice-14/main.webp` |
| `mice-15` | Мышка LOGITECH Wireless M650L | `images/products/mice-15/main.webp` |
| `mice-16` | Мышка LOGITECH Wireless M 185 | `images/products/mice-16/main.webp` |
| `mice-17` | Мышка Rapoo Wireless M100G Silent | `images/products/mice-17/main.webp` |
| `mice-18` | Мышка LOGITECH G 102 | `images/products/mice-18/01.webp`<br>`images/products/mice-18/02.webp`<br>`images/products/mice-18/03.webp`<br>`images/products/mice-18/04.webp` |
| `mice-19` | Мышка LOGITECH M 90 | `images/products/mice-19/01.webp`<br>`images/products/mice-19/02.webp`<br>`images/products/mice-19/03.webp`<br>`images/products/mice-19/04.webp` |
| `mice-20` | Мышка LOGITECH Wireless M 171 | `images/products/mice-20/01.webp`<br>`images/products/mice-20/02.webp`<br>`images/products/mice-20/03.webp`<br>`images/products/mice-20/04.webp` |
| `mice-21` | Мышка LOGITECH Wireless M 172 | `images/products/mice-21/01.webp`<br>`images/products/mice-21/02.webp`<br>`images/products/mice-21/03.webp`<br>`images/products/mice-21/04.webp` |

### Прочие аксессуары

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-other_accessories-7` | Бейсус C00081100121-00 BackseatPal L1 In-vehicle Car Charger 3U+3C 110W Cosmic Black | `images/products/acc-other_accessories-7/main.webp` |
| `acc-other_accessories-8` | Бейсус P1011160A113-01 Palm Fast Charger C+U 30W EU Cluster Black | `images/products/acc-other_accessories-8/main.webp` |
| `acc-other_accessories-9` | Бейсус WKCD010013 Orange Dot Wireless Presenter (Green Laser)(Charging) Grey | `images/products/acc-other_accessories-9/main.webp` |

### Колонки

| ID | Товар | Обработанные файлы |
|---|---|---|
| `speakers-1` | Калонка HP 2111 | `images/products/speakers-1/main.webp` |
| `speakers-2` | Калонка Kisonli A101S | `images/products/speakers-2/main.webp` |
| `speakers-3` | Калонка Philips SPA 2209 | `images/products/speakers-3/main.webp` |
| `speakers-4` | Бейсус A20067900117-00 AeQur VO20 Portable Wireless Speaker | `images/products/speakers-4/main.webp`<br>`images/products/speakers-4/02.webp` |

### USB-хабы

| ID | Товар | Обработанные файлы |
|---|---|---|
| `acc-usb_hubs-1` | Бейсус B0005280B811-10 UltraJoy Series 4-Port HUB Lite 15cm Space Grey?USB-A to USB 3.0*4+USB-C 5V? | `images/products/acc-usb_hubs-1/main.webp` |
| `acc-usb_hubs-2` | Бейсус CAHUB-DG0G Working Station Three-Screen Multifunctional Type-C HUB AdapterDark gray | `images/products/acc-usb_hubs-2/main.webp` |
| `acc-usb_hubs-3` | Бейсус WKWG070013 Metal Gleam Series 4-in-1 Multifunctional Type-C HUB Docking Station Gray?Type-C t | `images/products/acc-usb_hubs-3/main.webp` |
| `acc-usb_hubs-4` | Куди Cudy UH40A 4-Port USB-A 3.0 Hub | `images/products/acc-usb_hubs-4/main.webp` |
| `acc-usb_hubs-5` | Куди Cudy UH405 5-IN-1 USB-C Hub with 4K HDMI | `images/products/acc-usb_hubs-5/main.webp` |
| `acc-usb_hubs-6` | Куди Cudy UH407 7-IN-1 USB C Hub with 4K HDMI | `images/products/acc-usb_hubs-6/main.webp` |
| `acc-usb_hubs-7` | Куди Cudy UH605 5-IN-1 USB Hub with GbE | `images/products/acc-usb_hubs-7/main.webp` |
| `acc-usb_hubs-8` | Куди Cudy UH606 6-IN-1 USB-C Hub with GbE & 4K@60Hz HDMI | `images/products/acc-usb_hubs-8/main.webp` |

### Веб-камеры

| ID | Товар | Обработанные файлы |
|---|---|---|
| `webcams-1` | Вебка Logitech C922 | `images/products/webcams-1/main.webp` |
| `webcams-2` | Вебка Logitech C920 Pro | `images/products/webcams-2/main.webp` |
| `webcams-3` | Вебка Logitech C270/С270i | `images/products/webcams-3/main.webp`<br>`images/products/webcams-3/02.webp`<br>`images/products/webcams-3/03.webp` |

## Визуальные листы «до / после»

Листы «до» собраны из файлов исходного `main`; листы «после» — из обработанных изображений. Они показывают изображения на едином нейтральном полотне для сравнения краёв, ореолов, центровки и масштаба. Это контактные листы изображений, а не скриншоты страниц сайта.

- 01: [До](screenshots/photo-bg-stage-3/before/before-01.jpg) · [После](screenshots/photo-bg-stage-3/after/after-01.jpg)
- 02: [До](screenshots/photo-bg-stage-3/before/before-02.jpg) · [После](screenshots/photo-bg-stage-3/after/after-02.jpg)
- 03: [До](screenshots/photo-bg-stage-3/before/before-03.jpg) · [После](screenshots/photo-bg-stage-3/after/after-03.jpg)
- 04: [До](screenshots/photo-bg-stage-3/before/before-04.jpg) · [После](screenshots/photo-bg-stage-3/after/after-04.jpg)
- 05: [До](screenshots/photo-bg-stage-3/before/before-05.jpg) · [После](screenshots/photo-bg-stage-3/after/after-05.jpg)
- 06: [До](screenshots/photo-bg-stage-3/before/before-06.jpg) · [После](screenshots/photo-bg-stage-3/after/after-06.jpg)
- 07: [До](screenshots/photo-bg-stage-3/before/before-07.jpg) · [После](screenshots/photo-bg-stage-3/after/after-07.jpg)

## Проверки и ограничения

Успешно выполнены проверки:

- все 140 выходных файлов читаются как WebP с альфа-каналом и прозрачными пикселями;
- размеры полотен совпадают с исходными;
- ссылки на основные и дополнительные фото существующих товаров сохраняются и разрешаются;
- проверено, что изменённые пути не используются товарами вне области этапа;
- SHA-256 `products.json` совпадает с файлом из базового `main`;
- вручную просмотрены семь контактных листов «до» и семь «после», включая дополнительные ракурсы.

Проверка страниц магазина в настольном и мобильном браузере не завершена: локальный сервер ветки не открылся в удалённом браузере, а доступный локальный Chromium отсутствует. Поэтому поиск, избранное, сравнение и карточки товара не проверялись интерактивно именно на этой ветке; для них нет скриншотов страниц. Изображения проверены по контактным листам, а ссылки и данные каталога — статически.
