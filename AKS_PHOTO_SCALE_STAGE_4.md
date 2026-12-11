# АКС — корректировка масштаба фотографий. Этап 4 из 5

**Рабочая ветка:** `photo-scale-stage-4`  
**База:** `main` на коммите `a919efa1e19be0fee27c7cddf2a682441c8ff24a`  
**Область:** сетевое оборудование и аксессуары электропитания по заданному списку.

## Прогресс

В области этапа в каталоге найдено 232 товара. Проверка выполняется партиями по 10 товаров; ветка не объединяется с `main`.

| Партия | Проверено товаров | Скорректировано товаров | Скорректировано файлов |
|---|---:|---:|---:|
| 1 | 10 | 9 | 12 |
| 2 | 10 | 10 | 13 |
| 3 | 10 | 10 | 10 |
| 4 | 10 | 10 | 11 |
| 5 | 10 | 10 | 16 |
| 6 | 10 | 3 | 6 |
| 7 | 10 | 3 | 6 |
| 8 | 10 | 1 | 2 |
| 9 | 10 | 0 | 0 |
| 10 | 10 | 4 | 4 |
| 11 | 10 | 0 | 0 |
| 12 | 10 | 0 | 0 |
| 13 | 10 | 4 | 4 |
| 14 | 10 | 6 | 8 |
| 15 | 10 | 6 | 10 |
| 16 | 10 | 1 | 1 |
| 17 | 10 | 0 | 0 |
| 18 | 10 | 0 | 0 |
| **Всего** | **180** | **77** | **103** |

В первой партии скорректированы фотографии `routers-40`, `routers-12`, `ups-4`, `ups-13`, `wifi-11`, `switches-1`, `switches-26`, `switches-37` и `access-10`. Для `switches-26` и `switches-37` обработаны также дополнительные кадры галерей. `wifi-12` проверен и оставлен без изменений: устройство доходит до края исходного кадра, поэтому увеличение могло бы его обрезать.

Во второй партии скорректированы основные фотографии `access-1`, `access-2`, `access-8`, `routers-16`, `routers-18`, `routers-19`, `routers-25`, `routers-41`, `bridges-3` и `network_accessories-10`. Дополнительно выровнены галерейные кадры `routers-18/02`, `routers-18/03` и `routers-25/02`. У продуктов `routers-19` и `bridges-3` оставлены без изменений пять дополнительных изображений размером 96×96: при таком исходном разрешении масштабирование сделало бы детали заметно размытыми.

В третьей партии скорректированы основные фотографии `access-4`, `ip_telephony-6`, `ip_telephony-9`, `stabilizers-1`, `stabilizers-7`, `switches-5`, `switches-8`, `switches-13`, `switches-22` и `ups-8`. Эти изображения заметно недозаполняли карточку; после изменения объект занимает около 85% длинной стороны.

В четвёртой партии исправлены `ups-9`, `ups-11`, `ups-12`, `ups-14`, `wifi-2`, `wifi-9`, `wifi-10`, `bridges-1`, `access-11` и `network_accessories-12`. У `ups-14` скорректирован также дополнительный кадр галереи. После проверки поля изображений каталога выявлено 52 товара без основного фото; эти карточки включены в общий аудит, но масштабировать в них нечего.

В пятой партии обработаны `switches-27`—`switches-36`. Скорректированы десять основных и шесть дополнительных фотографий; ещё два дополнительных кадра в этой партии уже находились в диапазоне 80–90% и сохранены без изменений.

В шестой партии проверены `routers-1`, `routers-14`, `routers-28`, `routers-29`, `routers-31`, `routers-32`, `routers-33`, `switches-38`, `switches-39` и `switches-40`. Фотографии первых семи товаров уже находились в требуемом масштабе; у трёх коммутаторов увеличены основные кадры и три полноразмерных изображения галереи.

В седьмой партии проверены `routers-3`—`routers-9`, `routers-39`, `mesh-13` и `mesh-15`. В первых семи карточках антенны и корпуса уже заполняли кадр в требуемом диапазоне. У `routers-39` и двух Mesh-моделей скорректированы основные и дополнительные фотографии, сохранив отступы от длинных антенн.

В восьмой партии проверены `access-3`, `access-5`, `access-6`, `access-7`, `access-9` и `ip_telephony-1`—`ip_telephony-5`, включая дополнительные кадры товаров с галереей. Масштаб основных фото соответствует категории; `access-3` не увеличивался, поскольку устройство уже обрезано границей исходного файла. У `ip_telephony-3` увеличены два очень мелких дополнительных кадра; кадр шириной 250 пикселей оставлен в его исходном максимальном разрешении.

В девятой партии проверены `ip_telephony-7`, `ip_telephony-8`, `ip_telephony-10` и `mesh-1`, `mesh-2`, `mesh-3`, `mesh-4`, `mesh-6`, `mesh-7`, `mesh-8`. Основные кадры этих карточек уже сбалансированы: длинная сторона находится примерно в диапазоне 80–90%, поэтому повторная обработка не требовалась.

В десятой партии проверены `mesh-9`, `mesh-10`, `mesh-11`, `mini_pbx-1`, `network_cables-1`, `network_cables-2`, `network_cables-10`, `cards-1`, `strips-1` и `strips-2`, включая дополнительный кадр сетевой карты. У `mesh-11`, `mini_pbx-1` и двух сетевых фильтров предметы почти касались границ; масштаб уменьшен, сохранено исходное максимальное разрешение. Остальные кадры оставлены без изменений как уже сбалансированные.

В одиннадцатой партии проверены `routers-10`, `routers-11`, `routers-13`, `routers-15`, `routers-17`, `routers-20`, `routers-21`, `routers-22`, `routers-23` и `routers-24`, включая три дополнительных кадра галереи. Изображения основных роутеров и два полноразмерных кадра уже имели правильный масштаб; дополнительный кадр `routers-24/03` оставлен без обработки из-за исходного размера 96×96.

В двенадцатой партии проверены `stabilizers-2`, `stabilizers-3` и коммутаторы `switches-2`, `switches-3`, `switches-4`, `switches-6`, `switches-7`, `switches-9`, `switches-10`, `switches-11`, включая дополнительный кадр `switches-3/02`. Стабилизаторы, коммутаторы и упаковочный кадр уже оставляют нормальные поля; изменения не потребовались.

В тринадцатой партии проверены коммутаторы `switches-12`, `switches-14`—`switches-21` и `switches-23`. У четырёх фото (`switches-12`, `switches-18`, `switches-19`, `switches-20`) длинная сторона почти касалась краёв исходного кадра; изображение целиком равномерно уменьшено до 86% и помещено по центру белого холста того же размера. Это сохранило пропорции и все детали, добавив безопасные поля. Остальные шесть фото оставлены без изменений.

В четырнадцатой партии проверены `switches-24`, `switches-25`, `ups-2`, `ups-3`, `ups-5`, `ups-6`, `ups-7`, `ups-10`, `wifi-1` и `wifi-3`, включая три дополнительных кадра галерей. У `switches-25` основной и дополнительный кадры доходили до боковых краёв; оба целиком уменьшены до 86%. Фотографии `ups-3` и `ups-5` уменьшены до 92%, `ups-7` — до 87%, а карточки `wifi-1` и `wifi-3` вместе с их дополнительными кадрами — до 94%, чтобы оставить свободные поля у антенн. Всего скорректировано шесть товаров и восемь файлов; остальные кадры уже подходили по масштабу.

В пятнадцатой партии проверены `wifi-5`, `wifi-6`, `wifi-7`, `wifi-8`, `bridges-2`, `bridges-4`, `bridges-5`, `bridges-6`, `bridges-7` и `ups-15`, включая 12 дополнительных кадров. Масштаб уменьшен для пяти фотографий адаптера `wifi-5`, снимков `wifi-7`, `bridges-2`, `bridges-5`, `bridges-6` и `bridges-7`; это добавило поля вокруг USB-адаптера, упаковки, антенн, радиомостов и тарелки. У шести дополнительных кадров `bridges-4` и `bridges-5` исходное разрешение только 96×96; они сохранены без увеличения, чтобы не усиливать размытость. Итого в партии исправлено шесть товаров и десять файлов.

В шестнадцатой партии проверены `ups-16`, `ups-17`, `access-12`, `access-13`, `network_accessories-8`, `network_accessories-9`, `cards-3`, `cards-4`, `cards-5` и `routers-26`, включая три дополнительных кадра. Большинство основных и дополнительных фото уже находилось в диапазоне заполнения около 80–90%. В дополнительном виде `routers-26/02` сам белый роутер занимал слишком малую часть кадра; его содержимое увеличено до примерно 80% ширины и центрировано, с сохранением полей. В партии исправлен один товар и один файл.

В семнадцатой партии проверены роутеры `routers-27`, `routers-30`, `routers-34`, `routers-35`, `routers-36`, `routers-37`, `routers-38`, `routers-42`, `routers-43` и `routers-44`. Антенны и корпуса занимают примерно 82–89% длинной стороны, с отступами от краёв. Изменения масштаба не потребовались.

В восемнадцатой партии проверены `routers-45`, `routers-46`, `mesh-14`, `mesh-16`, `mesh-17`, `wifi-17`, `wifi-18`, `wifi-19`, `wifi-20` и `wifi-21`, включая пять дополнительных фотографий. Антенны, mesh-узлы и адаптеры сохраняют поля и заполняют примерно 80–90% длинной стороны; дополнительная галерея mesh-роутеров тоже проверена. Корректировка не потребовалась.

Изменения увеличивают и центрируют видимый предмет, сохраняя пропорции. Все скорректированные кадры сохранены в WebP; исходный тип фона сохранён, фон не удалялся и не добавлялся. Проверка геометрии показала заполнение около 85% по длинной стороне. `products.json`, CSS, JS, карточки, цены, остатки, характеристики и идентификаторы не менялись.

## Визуальные материалы

- Контактные листы основных фотографий до обработки: `reports/photo-scale-stage-4/before/`.
- Контактные листы фотографий галерей до обработки: `reports/photo-scale-stage-4/before/gallery-01.jpg` — `gallery-04.jpg`.
- Сравнение партий: `reports/photo-scale-stage-4/before/batch-01.jpg`, `reports/photo-scale-stage-4/after/batch-01.jpg`, `reports/photo-scale-stage-4/before/batch-02.jpg` и `reports/photo-scale-stage-4/after/batch-02.jpg`;
- Сравнение третьей партии: `reports/photo-scale-stage-4/before/batch-03.jpg` и `reports/photo-scale-stage-4/after/batch-03.jpg`;
- Сравнение четвёртой партии: `reports/photo-scale-stage-4/before/batch-04.jpg` и `reports/photo-scale-stage-4/after/batch-04.jpg`;
- Дополнительный кадр товара `ups-14`: `reports/photo-scale-stage-4/before/batch-04-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-04-gallery.jpg`;
- Сравнение пятой партии и её кадров галереи: `reports/photo-scale-stage-4/before/batch-05.jpg`, `reports/photo-scale-stage-4/after/batch-05.jpg`, `reports/photo-scale-stage-4/before/batch-05-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-05-gallery.jpg`;
- Сравнение шестой партии и галерейных кадров `switches-38`—`switches-40`: `reports/photo-scale-stage-4/before/batch-06.jpg`, `reports/photo-scale-stage-4/after/batch-06.jpg`, `reports/photo-scale-stage-4/before/batch-06-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-06-gallery.jpg`;
- Сравнение седьмой партии и кадров Mesh-галереи: `reports/photo-scale-stage-4/before/batch-07.jpg`, `reports/photo-scale-stage-4/after/batch-07.jpg`, `reports/photo-scale-stage-4/before/batch-07-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-07-gallery.jpg`;
- Сравнение восьмой партии и дополнительных кадров: `reports/photo-scale-stage-4/before/batch-08.jpg`, `reports/photo-scale-stage-4/after/batch-08.jpg`, `reports/photo-scale-stage-4/before/batch-08-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-08-gallery.jpg`;
- Сравнение девятой партии: `reports/photo-scale-stage-4/before/batch-09.jpg` и `reports/photo-scale-stage-4/after/batch-09.jpg`;
- Сравнение десятой партии и галерейного кадра сетевой карты: `reports/photo-scale-stage-4/before/batch-10.jpg`, `reports/photo-scale-stage-4/after/batch-10.jpg`, `reports/photo-scale-stage-4/before/batch-10-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-10-gallery.jpg`;
- Сравнение одиннадцатой партии и кадров роутеров: `reports/photo-scale-stage-4/before/batch-11.jpg`, `reports/photo-scale-stage-4/after/batch-11.jpg`, `reports/photo-scale-stage-4/before/batch-11-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-11-gallery.jpg`;
- Сравнение двенадцатой партии и галереи `switches-3`: `reports/photo-scale-stage-4/before/batch-12.jpg`, `reports/photo-scale-stage-4/after/batch-12.jpg`, `reports/photo-scale-stage-4/before/batch-12-gallery.jpg`, `reports/photo-scale-stage-4/after/batch-12-gallery.jpg`.
- Сравнение тринадцатой партии: `reports/photo-scale-stage-4/before/batch-13.jpg` и `reports/photo-scale-stage-4/after/batch-13.jpg`.
- Сравнение четырнадцатой партии и галерейных кадров: `reports/photo-scale-stage-4/before/batch-14.jpg`, `reports/photo-scale-stage-4/after/batch-14.jpg`, `reports/photo-scale-stage-4/before/batch-14-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-14-gallery.jpg`.
- Сравнение пятнадцатой партии и галерейных кадров: `reports/photo-scale-stage-4/before/batch-15.jpg`, `reports/photo-scale-stage-4/after/batch-15.jpg`, `reports/photo-scale-stage-4/before/batch-15-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-15-gallery.jpg`.
- Сравнение шестнадцатой партии и галереи: `reports/photo-scale-stage-4/before/batch-16.jpg`, `reports/photo-scale-stage-4/after/batch-16.jpg`, `reports/photo-scale-stage-4/before/batch-16-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-16-gallery.jpg`.
- Сравнение семнадцатой партии: `reports/photo-scale-stage-4/before/batch-17.jpg` и `reports/photo-scale-stage-4/after/batch-17.jpg`.
- Сравнение восемнадцатой партии и кадров галереи: `reports/photo-scale-stage-4/before/batch-18.jpg`, `reports/photo-scale-stage-4/after/batch-18.jpg`, `reports/photo-scale-stage-4/before/batch-18-gallery.jpg` и `reports/photo-scale-stage-4/after/batch-18-gallery.jpg`.
- Это контактные листы исходников и результатов, а не снимки страницы сайта.

## Итоговый аудит каталога

- Проверено **232 товара** в 19 назначенных категориях: 180 карточек с фотографиями и 52 карточки без основного фото и галереи.
- Проверено **418 ссылок на изображения**, **237 уникальных файлов**. Все файлы существуют и декодируются как WebP; битых путей и повреждённых файлов — **0**.
- В 18 партиях проверены все 180 карточек с фотографиями и их доступные галерейные кадры. Исправлено **77 товаров** и **103 файла изображений**.
- Шесть кадров галерей `bridges-4` и `bridges-5` имеют только 96×96 пикселей; они оставлены без увеличения, чтобы не сделать детали ещё более размытыми.
- `products.json` не изменялся. Изображения, на которые ссылаются товары вне зоны этапа, не менялись. Цены, остатки, характеристики, ID, SKU, коды 1С, CSS и JS не затрагивались.

### Товары без фотографий

У этих карточек не задано ни основное фото, ни кадры галереи; масштабировать нечего. Список нужен для отдельного этапа добавления фотографий.

### UPS (1)
- `ups-1` — APC Easy UPS RAIL KIT. 700mm for SRV1. SRV2. SRV3kVA

### Батареи для UPS (3)
- `batteries-1` — Батарейка MERCURY SEALED LEADED BATTERY 8.2AH/12V
- `batteries-2` — Батарейка 12 В 5 Ампер
- `batteries-3` — Батарейка MERCURY SEALED LEADED BATTERY 9AH/12V

### Инверторы (2)
- `inverters-1` — Инвертор Mercury Inverter 1200 with LCD PANE
- `inverters-2` — Инвертор Mercury MC-33024E Radiant Inverter 3kva/24V

### Коннекторы и розетки (8)
- `connectors-1` — Зажим RJ45 HT 546 Зард
- `connectors-2` — Зажим RJ45 Прастой
- `connectors-3` — Зажим RJ45
- `connectors-4` — Конектор RJ45 ( 100 донага )
- `connectors-5` — Конектор RJ45 Железный сквозной
- `connectors-6` — Розетка RJ45 Кришка
- `connectors-7` — Розетка RJ45 Сат 6 1 Выход
- `connectors-8` — Розетка RJ45 Сат 6 2 Выход

### Патч-панели (3)
- `patch_panels-1` — Network patch panel CAT6 UTP 24port
- `patch_panels-2` — Network patch panel CAT6 UTP 48port
- `patch_panels-3` — Зажим Пач Панель

### Серверные шкафы (14)
- `server_racks-1` — Шкаф 15 U 600x1000mm standing type server rack
- `server_racks-2` — Шкаф 18 U 600x1000mm standing type server rack
- `server_racks-3` — Шкаф 22 U 600x1000mm standing type server rack
- `server_racks-4` — Шкаф 32U 600x1000mm standing type server rack
- `server_racks-5` — Шкаф 37 U 600x1000 mm wall mounted type
- `server_racks-6` — Шкаф 4 U 600x450mm Китай
- `server_racks-7` — Шкаф 42U 800x1000mm standing type server rack
- `server_racks-8` — Шкаф 6 U 600x450mm Китай
- `server_racks-9` — Шкаф 9 U 600x450mm Китай
- `server_racks-10` — Шкаф 42U 600x1200mm standing type server rack
- `server_racks-11` — Шкаф 27U 600x1000mm standing type server rack
- `server_racks-12` — Шкаф 22 U 600x600mm standing type server rack
- `server_racks-13` — Шкаф 12 U 600x450mm Китай
- `server_racks-14` — Шкаф 42U 600x1000mm standing type server rack

### Сетевые аксессуары (9)
- `network_accessories-1` — Кабель канал Metal cable manager 1U 19inch
- `network_accessories-2` — РЕЛЬС Sliding shelf for 600*1000mm cabinets
- `network_accessories-3` — Тестер Lan
- `network_accessories-4` — Полка серверный шкаф калон
- `network_accessories-5` — Полка серверный шкаф майда
- `network_accessories-6` — D Link Медиаконвертор 10/100 Прастой
- `network_accessories-7` — D Link Медиаконвертор 10/100/1000 Гигабайт
- `network_accessories-11` — Блок Питани для гранстрим телефон
- `network_accessories-13` — Шкаф 5 Pairs Punch Down Tool

### Сетевые кабели (7)
- `network_cables-3` — Кабель SFTP Cat6 305M Бабина Сафед Китай
- `network_cables-4` — Кабель SFTP Cat6 Сиех Бабина арзон
- `network_cables-5` — Кабель SFTP Cat6 0.56mm Copper, 80*0.12AL-MGbraiding PVC+PEdouble Jacket Outdoor
- `network_cables-6` — Кабель SFTP AMPXL 6668 Сat 6 24AVG
- `network_cables-7` — OM3-150M indoor fiber cable , PVC jacket 4 cores
- `network_cables-8` — Кабель SFTP Cat6 0.56mm Copper, 80*0.12 AL-MG braiding Indoor
- `network_cables-9` — Кабель Baseus High Speed CAT5 Gigabit (Round Cable)10m Cluster Black

### Сетевые фильтры / пилоты (3)
- `strips-3` — Пилот Китай 3m
- `strips-4` — Пилот Стоичный 8 Портов
- `strips-5` — Пилот MERCURY 6240U-SCK 5m

### Стабилизаторы (2)
- `stabilizers-6` — Стабилизатор AVR ANDELI 500va
- `stabilizers-8` — Стабилизатор Automatic Voltage Regulator 1500VA

## Ограничение браузерной проверки

CUA вернул ошибку `Browser runtime unavailable`. Установленный `/usr/bin/chromium` не запускается: отсутствует `/usr/lib/chromium/chromium`; Playwright сообщает об отсутствии `chrome-headless-shell`. Поэтому проверить в браузере опубликованные индивидуальные карточки, галерею и компьютерную/мобильную версии не удалось. Скриншоты в `reports/photo-scale-stage-4/` — контактные листы исходников и результатов, а не снимки сайта. Рабочая ветка не объединялась с `main`, поэтому изменения ещё не опубликованы на GitHub Pages.

Следующее действие для закрытия проверки: открыть ветку в браузерном окружении, проверить карточки и галерею на компьютере и телефоне, затем решить отдельно вопрос 52 карточек без фотографий. До этого live-проверку сайта считать невыполненной.
