# АКС — поступление 16.12.2026

Проверены все 15 позиций по `products.json`, названиям и привязкам в `catalog_products` и `catalog_1c_codes`. Проверены данные витрины `catalog_storefront_products`.

**Уже существовали — 6. Добавлены — 5. Требуют уточнения — 4.** Для пяти новых карточек записей Supabase и подтверждённых кодов 1С не найдено. Цены и остатки не задавались. До регистрации реального кода в 1С и привязки к указанному ID синхронизация этих пяти карточек не подтверждена.

| № | Товар | Статус | ID сайта | Код 1С | Фото и характеристики | Источник и замечания |
|---:|---|---|---|---|---|---|
| 1 | WD Purple 4 TB New | Уже существовал | hdd-006 | НФ-00000712 | Фото прозрачное, характеристики серии сохранены | [WD Purple](https://documents.westerndigital.com/content/dam/doc-library/en_us/assets/public/wd/product/internal-storage/wd-purple/data-sheet-wd-purple-hdd.pdf). Точный артикул диска не указан. |
| 2 | WD Purple 8 TB New | Уже существовал | hdd-005 | НФ-00000163 | Фото прозрачное, характеристики серии сохранены | [WD Purple](https://documents.westerndigital.com/content/dam/doc-library/en_us/assets/public/wd/product/internal-storage/wd-purple/data-sheet-wd-purple-hdd.pdf). Для 8 ТБ существуют разные артикулы. |
| 3 | Rapoo Wireless M100G Silent | Уже существовал | mice-17 | НФ-00000356 | Карточка сохранена; существующее фото с белым фоном | [Rapoo M100G Silent](https://www.rapoo.com/en/product/M100G-Silent). Фото существующей карточки не менялось. |
| 4 | Gigabyte H610M-K DDR4 | Требует уточнения | — | — | Есть похожая карточка mb-005 «Gigabyte H610 DDR4», точная модель в ней отсутствует | [GIGABYTE H610M K DDR4](https://www.gigabyte.com/Motherboard/H610M-K-DDR4-rev-10). В 1С у mb-005 код НФ-00000318. Нужна маркировка платы или код поступления, чтобы исключить дубль. |
| 5 | ASUS Z790-V-AX-WIFI | Добавлен | mb-020 | — | Фото ASUS без коробки, WebP с прозрачностью; параметры платы и конструктора заполнены | [ASUS PRIME Z790-V AX](https://www.asus.com/motherboards-components/motherboards/prime/prime-z790-v-ax/techspec/). Обозначение AX принято за модель, Wi-Fi — за функцию. У ASUS есть также [Z790-V WIFI](https://www.asus.com/motherboards-components/motherboards/prime/prime-z790-v-wifi/); перед привязкой 1С сверить наклейку. |
| 6 | ASUS Z890-P DDR5 | Добавлен | mb-021 | — | Фото ASUS без коробки, WebP с прозрачностью; параметры платы и конструктора заполнены | [ASUS PRIME Z890-P](https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p/techspec/). Использована версия без WIFI. |
| 7 | Gigabyte Z790 D DDR5 | Уже существовал | mb-015 | НФ-00000320 | Фото прозрачное, существующие параметры сохранены | Совпадение названия и кода с каталогом и 1С; [карточка продавца](https://olam.tj/products/gigabyte-z790-d-ddr5). |
| 8 | ASUS Z790-P D4 DDR4 | Уже существовал | mb-17 | НФ-00001139 | Фото прозрачное, существующие параметры сохранены | [ASUS PRIME Z790-P D4](https://www.asus.com/motherboards-components/motherboards/prime/prime-z790-p-d4/techspec/). Запись и код найдены в Supabase. |
| 9 | Плата ARGB простая | Требует уточнения | — | — | Фото и характеристики неизвестны | Нет производителя, модели и сведений о разъёмах. Нужны фото платы и маркировка. |
| 10 | Плата ARGB 8 портов | Требует уточнения | — | — | Фото и характеристики неизвестны | Нужны фото, маркировка и тип восьми портов. |
| 11 | Redmi G34WQ 2026, 34″ | Уже существовал | monitors-16 | НФ-00001000 | Фото прозрачное, существующие параметры сохранены | [REDMI G34WQ 2026](https://www.mi.com/redmi-monitors/g34wq-2026). |
| 12 | AOC 27B30H | Добавлен | monitors-29 | — | Фото [AOC 27B30H](https://microless.com/cdn/products/41eb3e4e47731f82ea66df17642dd86c-hi.jpg) очищено, WebP с прозрачностью; IPS, FHD, 100 Гц | [AOC](https://ap.aoc.com/product/27B30H). Частота 100 Гц по HDMI. |
| 13 | Redmi G27Q 2026, 2K, 200 Гц | Добавлен | monitors-30 | — | Фото [P27QDB-RG](https://maxmobiles.ru/images/thumbnails/1283/1283/detailed/146/1_3voi-3b_cnv4-cl.jpg) очищено, WebP с прозрачностью; Fast IPS, QHD, 200 Гц | [Xiaomi](https://www.mi.com/redmi-monitors/g27q-2026). Существующие G27Q 240/320 Гц сохранены отдельно. |
| 14 | Philips 27M2N3500LQ, 2K, 200 Гц | Добавлен | monitors-31 | — | Фото Philips очищено, WebP с прозрачностью; Fast IPS, QHD, 200 Гц | [Philips 27M2N3500LQ/93](https://www.philips.com.cn/c-p/27M2N3500LQ_93/fast-ips-gaming-monitor-quad-hd-gaming-monitor). Использована региональная версия /93. |
| 15 | HP S27, 27″, IPS, FHD, 144 Гц | Требует уточнения | — | — | Фото и точная модификация не подтверждены | [Карточка продавца](https://www.startech.com.bd/hp-s27-27-inch-monitor) содержит 144 Гц. Нужен product number или фото наклейки HP для сверки с производителем. |

## Проверки

- JSON валиден, новые ID уникальны. Существующие товары, их изображения и коды сохранены.
- Пять новых изображений просмотрены на контрастном фоне. Для новых файлов проверена прозрачность WebP.
- Проверены карточки категорий, фильтры, поиск, сравнение и индивидуальные страницы в Chromium при ширине 1366 и 390 px. В локальной проверке ответы Supabase имитировались.
- Запросы к реальному Supabase подтвердили привязки и наличие строк витрины у шести существующих товаров. Для пяти новых ID строк и кодов 1С нет. Запись цен, остатков и API не менялись.
- Проверены тесты конструктора ПК, включая сокет, память и форм-фактор новых плат. Для расчёта мощности новых плат нет подтверждённого энергопотребления, поэтому конструктор может сообщать о недостатке данных.
