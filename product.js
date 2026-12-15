(() => {
  const state = { products: [], byId: new Map() };

  const galleryState = {
    images: [],
    productName: "",
    currentIndex: 0,
    lightboxOpen: false,
    lightboxZoom: 1,
    panX: 0,
    panY: 0,
    activePointers: new Map(),
    drag: null,
    pinch: null,
    lastTap: null,
    closeTimer: null,
    previousFocus: null,
    scrollY: 0,
    previousBodyOverflow: "",
    previousBodyPaddingRight: ""
  };
  const zoomSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"></circle><path d="m16 16 5 5"></path><path d="M10.8 7.7v6.2M7.7 10.8h6.2"></path></svg>';
  const $ = (selector) => document.querySelector(selector);
  const laptopSvg = '<svg viewBox="0 0 120 82" role="img" aria-label="Иконка ноутбука" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="8" width="80" height="53" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><path d="M14 67h92l8 7H6l8-7Z" fill="#d7dce6" stroke="#657086" stroke-width="3" stroke-linejoin="round"/><path d="M33 22h54v28H33z" fill="#fff" opacity=".8"/><path d="M47 36h26" stroke="#635bff" stroke-width="3" stroke-linecap="round"/></svg>';
  const monoSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка моноблока" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="7" width="84" height="55" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><path d="M42 70h36l4 8H38l4-8Z" fill="#d7dce6" stroke="#657086" stroke-width="3" stroke-linejoin="round"/><path d="M31 22h58v28H31z" fill="#fff" opacity=".82"/><circle cx="60" cy="15" r="2" fill="#657086"/><path d="M48 36h24" stroke="#635bff" stroke-width="3" stroke-linecap="round"/></svg>';

  const gpuSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка видеокарты" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="18" width="94" height="50" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><circle cx="48" cy="43" r="13" fill="#fff" stroke="#635bff" stroke-width="3"/><circle cx="80" cy="43" r="13" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M20 29h-8v28h8M99 29h9v28h-9" stroke="#657086" stroke-width="3"/></svg>';
  const cpuSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка процессора" xmlns="http://www.w3.org/2000/svg"><rect x="29" y="15" width="62" height="56" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><rect x="43" y="29" width="34" height="28" rx="3" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M39 8v7M51 8v7M63 8v7M75 8v7M87 8v7M39 71v7M51 71v7M63 71v7M75 71v7M87 71v7M22 25h7M22 37h7M22 49h7M22 61h7M91 25h7M91 37h7M91 49h7M91 61h7" stroke="#657086" stroke-width="3" stroke-linecap="round"/></svg>';
  const ssdSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка SSD" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="25" width="80" height="36" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><circle cx="35" cy="43" r="5" fill="#635bff"/><path d="M52 36h35M52 43h24M52 50h29" stroke="#657086" stroke-width="3" stroke-linecap="round"/><path d="M28 18h64" stroke="#635bff" stroke-width="3" stroke-linecap="round"/></svg>';
  const genericSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка товара" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="16" width="80" height="54" rx="7" fill="#eef1f7" stroke="#657086" stroke-width="3"/><path d="M41 78h38" stroke="#635bff" stroke-width="4" stroke-linecap="round"/></svg>';
  const caseSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка корпуса" xmlns="http://www.w3.org/2000/svg"><rect x="31" y="8" width="58" height="70" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><rect x="42" y="19" width="36" height="31" rx="3" fill="#fff" stroke="#635bff" stroke-width="3"/><circle cx="49" cy="61" r="3" fill="#635bff"/><path d="M60 61h17M60 68h17" stroke="#657086" stroke-width="3" stroke-linecap="round"/></svg>';
  const psuSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка блока питания" xmlns="http://www.w3.org/2000/svg"><rect x="17" y="20" width="86" height="48" rx="6" fill="#eef1f7" stroke="#657086" stroke-width="3"/><circle cx="48" cy="44" r="15" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M48 29v30M33 44h30M77 34h16M77 44h16M77 54h10" stroke="#657086" stroke-width="3" stroke-linecap="round"/></svg>';
  const coolingSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка охлаждения" xmlns="http://www.w3.org/2000/svg"><circle cx="41" cy="43" r="23" fill="#eef1f7" stroke="#657086" stroke-width="3"/><circle cx="41" cy="43" r="6" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M41 20v17M41 49v17M18 43h17M49 43h17" stroke="#657086" stroke-width="3" stroke-linecap="round"/><rect x="72" y="25" width="26" height="36" rx="3" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M78 33h14M78 42h14M78 51h14" stroke="#657086" stroke-width="3" stroke-linecap="round"/></svg>';
  const motherboardSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка материнской платы" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="10" width="88" height="66" rx="5" fill="#eef1f7" stroke="#657086" stroke-width="3"/><rect x="28" y="23" width="24" height="24" rx="3" fill="#fff" stroke="#635bff" stroke-width="3"/><path d="M63 20h27M63 30h27M63 40h18M28 56h62M24 17v7M24 50v12M57 56v15M91 50v12" stroke="#657086" stroke-width="3" stroke-linecap="round"/></svg>';
  const ramSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка оперативной памяти" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="28" width="88" height="28" rx="4" fill="#eef1f7" stroke="#657086" stroke-width="3"/><path d="M28 28v-9M40 28v-9M52 28v-9M64 28v-9M76 28v-9M88 28v-9M28 56v9M40 56v9M52 56v9M64 56v9M76 56v9M88 56v9" stroke="#657086" stroke-width="3" stroke-linecap="round"/><path d="M29 40h62M29 48h35" stroke="#635bff" stroke-width="3" stroke-linecap="round"/></svg>';
  const hddSvg = '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка жёсткого диска" xmlns="http://www.w3.org/2000/svg"><rect x="19" y="13" width="82" height="60" rx="7" fill="#eef1f7" stroke="#657086" stroke-width="3"/><circle cx="60" cy="43" r="20" fill="#fff" stroke="#635bff" stroke-width="3"/><circle cx="60" cy="43" r="5" fill="#657086"/><path d="M60 23v40M40 43h40" stroke="#657086" stroke-width="2" opacity=".6"/></svg>';

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    }[char]));
  }

  function setError(message) {
    const status = $("#productStatus");
    status.classList.add("error");
    status.textContent = message;
  }

  const laptopUserValueTranslations = [
    [/\bPure Silver\b/gi, "Серебристый"],
    [/\bCool Silver\b/gi, "Серебристый"],
    [/\bLuna Grey\b/gi, "Серый"],
    [/\bMidnight Black\b/gi, "Чёрный"],
    [/\bCarbo Black\b/gi, "Чёрный"],
    [/\bMixed Black\b/gi, "Чёрный"],
    [/\bBlack\b/gi, "Чёрный"],
    [/\bWhite\b/gi, "Белый"],
    [/\bSilver\b/gi, "Серебристый"],
    [/\bGray\b/gi, "Серый"],
    [/\bGrey\b/gi, "Серый"],
    [/\bBlue\b/gi, "Синий"],
    [/\bGold\b/gi, "Золотистый"]
  ];

  const laptopScreenTermsToHide = new Set(["tn", "comfyview", "без сенсора"]);
  const laptopScreenValueTranslations = [
    [/\bTouchscreen\b/gi, "Сенсорный экран"],
    [/\bTouch\s+screen\b/gi, "Сенсорный экран"],
    [/\bTouch\b/gi, "Сенсорный экран"]
  ];

  function normalizeLaptopScreenValue(value) {
    const translated = laptopScreenValueTranslations.reduce(
      (result, [pattern, replacement]) => result.replace(pattern, replacement),
      value
    );
    return translated
      .split(",")
      .map((part) => part.trim())
      .filter((part) => !laptopScreenTermsToHide.has(part.toLowerCase()))
      .join(", ");
  }

  function normalizeLaptopUserValue(product, item) {
    const category = product.categoryName || product.category || "";
    if (category !== "Ноутбуки" || !item || typeof item.value !== "string") return item;

    const label = String(item.label || "").trim().toLowerCase();
    const isScreen = label === "экран";
    const userFacingCharacteristic = /цвет|покрыти|материал|особенност|клавиатур|раскладк|состояни|тип/.test(label);
    if (!userFacingCharacteristic && !isScreen) return item;

    let value = item.value;
    if (isScreen) value = normalizeLaptopScreenValue(value);
    if (userFacingCharacteristic) {
      value = laptopUserValueTranslations.reduce(
        (result, [pattern, replacement]) => result.replace(pattern, replacement),
        value
      );
    }

    return {
      ...item,
      value
    };
  }

  function mergeSpecs(product) {
    const merged = [];
    const labels = new Set();
    [...(product.verifiedSpecs || []), ...(product.catalogFacts || [])].forEach((item) => {
      if (!item || !item.label) return;
      const displayItem = normalizeLaptopUserValue(product, item);
      if (!String(displayItem.value ?? "").trim()) return;
      const key = item.label.trim().toLowerCase();
      if (labels.has(key)) return;
      labels.add(key);
      merged.push({...displayItem});
    });
    return merged;
  }

  function mainSpecs(product) {
    const specs = mergeSpecs(product);
    const category = product.categoryName || product.category || "";
    const find = (tests) => specs.find((item) => tests.some((test) => test(item.label.toLowerCase())));
    const wantedByCategory = {
      "Видеокарты":[["графика","модель"],["видеопамять","память"],["тип памяти"],["шина памяти"],["интерфейс"],["видеовыходы"]],
      "Процессоры":[["процессор"],["ядра/потоки"],["частота"],["кэш"],["сокет"],["графика"],["память"]],
      "SSD":[["накопитель"],["ёмкость","объём"],["интерфейс"],["форм-фактор"],["скорость чтения"],["скорость записи"]],
      "Материнские платы":[["модель"],["чипсет"],["сокет"],["тип памяти"],["форм-фактор"],["беспроводная сеть"]],
      "Оперативная память":[["модель"],["тип памяти"],["объём","ёмкость"],["частота"],["форм-фактор"],["задержка"]],
      "HDD":[["накопитель","модель"],["серия"],["ёмкость","объём"],["форм-фактор"],["интерфейс"],["назначение"]],
      "Корпуса":[["модель"],["форм-фактор"],["цвет"],["вентиляторы"],["поддержка радиатора"]],
      "Блоки питания":[["модель"],["мощность"],["стандарт"],["сертификат"],["модульность"]],
      "Охлаждение":[["модель","серия"],["тип охлаждения"],["размер радиатора"],["подсветка"]]
    };
    const tests = wantedByCategory[category] || [["процессор"],["оперативная память","память"],["накопител"],["экран"],["график"],["ос"]];
    const wanted = tests.map(labels => find(labels.map(label => value => value === label || value.includes(label)))).filter(Boolean);
    const uniqueWanted = wanted.filter((item,index,array) => array.findIndex(candidate => candidate.label === item.label) === index);
    if (uniqueWanted.length) return uniqueWanted;
    return specs.filter(item => !["Бренд","Категория"].includes(String(item.label || "").trim())).slice(0, 6);
  }

  function renderMainSpecs(product) {
    const mainSpecsNode = $("#mainSpecs");
    if (!mainSpecsNode) return;
    mainSpecsNode.innerHTML = mainSpecs(product).map((item) =>
      '<div class="main-spec-row"><dt>' + escapeHtml(item.label) + "</dt><dd>" +
      escapeHtml(item.value) + "</dd></div>"
    ).join("");
  }

  function laptopSpecGroup(item, presentation) {
    const sourceGroup = String(item.group || "").trim();
    const groupMap = presentation === "pilot-v3" ? {
      "Общие параметры":"Основная информация",
      "Процессор":"Процессор",
      "Оперативная память":"Оперативная память",
      "Память":"Оперативная память",
      "Накопители":"Накопители",
      "Экран":"Экран",
      "Графика":"Графика",
      "Видеокарта":"Графика",
      "Интерфейсы":"Подключения",
      "Подключения":"Подключения",
      "Габариты":"Корпус и питание",
      "Питание":"Корпус и питание",
      "Клавиатура":"Дополнительные характеристики",
      "Дополнительно":"Дополнительные характеристики"
    } : {
      "Общие параметры":"Общая информация",
      "Процессор":"Процессор",
      "Оперативная память":"Оперативная память",
      "Память":"Оперативная память",
      "Накопители":"Накопители",
      "Экран":"Экран",
      "Графика":"Видеокарта",
      "Интерфейсы":"Интерфейсы и подключения",
      "Габариты":"Корпус и габариты",
      "Питание":"Питание и аккумулятор",
      "Клавиатура":"Дополнительные характеристики",
      "Дополнительно":"Дополнительные характеристики"
    };
    return groupMap[sourceGroup] || "Дополнительные характеристики";
  }

  function renderFullSpecs(product) {
    const category = product.categoryName || product.category || "";
    const isLaptop = category === "Ноутбуки";
    const presentation = laptopSpecPresentation(product);
    const groups = new Map();
    const order = presentation === "pilot-v3"
      ? ["Основная информация","Процессор","Оперативная память","Экран","Накопители","Графика","Подключения","Корпус и питание","Дополнительные характеристики"]
      : isLaptop
      ? ["Общая информация","Процессор","Оперативная память","Накопители","Экран","Видеокарта","Интерфейсы и подключения","Корпус и габариты","Питание и аккумулятор","Дополнительные характеристики"]
      : ["Общие параметры","Экран","Процессор","Оперативная память","Память","Графика","Накопители","Интерфейсы","Питание","Клавиатура","Габариты","Дополнительно"];
    mergeSpecs(product).forEach((item) => {
      const group = isLaptop ? laptopSpecGroup(item, presentation) : (item.group || "Дополнительно");
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    });
    const orderedGroups = [
      ...order.filter(group => groups.has(group)),
      ...[...groups.keys()].filter(group => !order.includes(group))
    ];
    const specGroupsNode = $("#specGroups");
    if (!specGroupsNode) return;
    specGroupsNode.classList.toggle("laptop-spec-groups", isLaptop);
    specGroupsNode.innerHTML = orderedGroups.map((group) =>
      '<section class="spec-group' + (isLaptop ? ' laptop-spec-group' : '') + '"><h3>' + escapeHtml(group) + '</h3><dl class="full-spec-list">' +
      groups.get(group).map((item) =>
        '<div class="full-spec-row"><dt>' + escapeHtml(item.label) + "</dt><dd>" +
        escapeHtml(item.value) +
        "</dd></div>"
      ).join("") + "</dl></section>"
    ).join("");
  }

  function laptopSpecPresentation(product) {
    const category = product.categoryName || product.category || "";
    if (category !== "Ноутбуки" || product.id !== "laptop-001") return "previous";
    const requestedStyle = new URLSearchParams(window.location.search).get("specStyle");
    if (requestedStyle === "classic" || requestedStyle === "previous") return "previous";
    if (requestedStyle === "alternative" || requestedStyle === "variant2" || requestedStyle === "compact") return "alternative";
    return "pilot-v3";
  }

  function renderLaptopPilotDescription(product, copy) {
    const descriptionText = $("#productDescriptionText");
    if (!descriptionText) return;
    const specCategories = new Set(["Принтеры и МФУ", "Картриджи", "Расходные материалы", "Проекторы и экраны", "Аналоговые камеры", "IP-камеры", "Видеорегистраторы", "Домофоны"]);
    if (specCategories.has(product.category) && product.verifiedSpecs?.length) {
      const values = new Map(product.verifiedSpecs.map(item => [item.label, item.value]));
      const sentences = [];
      const add = (label, key) => {
        if (values.has(key)) sentences.push(label + " — " + String(values.get(key)).replace(/[.]$/, "") + ".");
      };
      if (product.category === "Принтеры и МФУ") {
        const technology = values.get("Технология печати");
        const color = values.get("Цветность");
        if (technology === "Лазерная" || technology === "Струйная" || technology === "Светодиодная") {
          const adjective = {"Лазерная":"Лазерное","Струйная":"Струйное","Светодиодная":"Светодиодное"}[technology];
          const purpose = values.has("Тип сканера") ? " с функцией сканирования" : "";
          const printType = color === "Цветная" ? " для цветной печати" : color === "Монохромная" ? " для чёрно-белой печати" : " печати";
          sentences.push(adjective + " устройство" + printType + purpose + ".");
        }
        add("Скорость чёрно-белой печати", "Скорость ч/б печати");
        add("Формат бумаги", "Формат бумаги");
      } else if (product.category === "Проекторы и экраны") {
        add("Нативное разрешение проектора", "Нативное разрешение");
        add("Световой поток", "Световой поток");
        add("Размер полотна экрана", "Размер полотна");
        add("Механизм управления", "Механизм управления");
      } else if (["Аналоговые камеры", "IP-камеры"].includes(product.category)) {
        add("Разрешение камеры", "Разрешение камеры");
        add("Фокусное расстояние объектива", "Фокусное расстояние");
        add("Ночная подсветка", "Ночная подсветка");
      } else {
        add("Тип устройства", "Тип устройства");
        add("Код расходника", "Код расходника");
        add("Совместимые устройства", "Совместимые устройства");
        add("Количество каналов", "Количество каналов");
      }
      if (sentences.length) {
        descriptionText.textContent = sentences.join(" ");
        return;
      }
    }
    const presentation = laptopSpecPresentation(product);
    if (presentation !== "pilot-v3" || product.id !== "laptop-001") {
      descriptionText.textContent = "Здесь собраны основные характеристики конкретной конфигурации " + copy.genitive + ".";
      return;
    }
    const paragraphs = [
      "Acer Aspire Go 15 AG15-42P-R917 — универсальный ноутбук с экраном 15,6″ для учёбы, офисных задач, браузера и повседневной работы. В этой конфигурации установлены AMD Ryzen 7 7730U, 16 ГБ оперативной памяти и встроенная AMD Radeon Graphics, поэтому ноутбук подходит для многозадачности без дискретной видеокарты.",
      "Экран с разрешением 1920×1080, покрытием ComfyView и частотой 60 Гц рассчитан на работу с текстом, таблицами и просмотр контента. SSD на 512 ГБ с интерфейсом PCIe NVMe 4.0 M.2 обеспечивает достаточно места для программ и файлов, а Windows 11 указана в составе конфигурации каталога.",
      "Для подключения в характеристиках указаны Wi‑Fi 6, Gigabit Ethernet, Bluetooth 5.1+, HDMI и USB. Серебристый ноутбук весит около 1,78 кг, оснащён цифровым блоком клавиатуры и аккумулятором 53 Вт·ч; подсветка клавиатуры в этой модификации не заявлена."
    ];
    descriptionText.innerHTML = paragraphs.map((paragraph) => "<p>" + escapeHtml(paragraph) + "</p>").join("");
  }

  const laptopCartIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle><path d="M2.5 3h2.2l2.1 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L21 7H6"></path></svg>';

  function applyProductCardVariant(product, copy) {
    const productContent = $("#productContent");
    if (!productContent) return;

    const isLaptop = copy.label === "Ноутбуки";
    const presentation = laptopSpecPresentation(product);
    productContent.classList.toggle("laptop-product", isLaptop);
    productContent.classList.toggle("laptop-alt-specs", presentation === "alternative");
    productContent.classList.toggle("laptop-pilot-v3", presentation === "pilot-v3");
    productContent.dataset.specStyle = presentation;

    const tabNav = document.querySelector(".product-tabs");
    const specsPanel = $("#tabSpecs");
    const descriptionPanel = $("#tabDescription");
    const reviewsPanel = $("#tabReviews");
    if (presentation === "pilot-v3") {
      if (tabNav) tabNav.hidden = true;
      if (descriptionPanel && specsPanel && descriptionPanel.parentNode === specsPanel.parentNode) {
        specsPanel.parentNode.insertBefore(descriptionPanel, specsPanel);
      }
      if (descriptionPanel) descriptionPanel.hidden = false;
      if (specsPanel) specsPanel.hidden = false;
      if (reviewsPanel) reviewsPanel.hidden = true;
    }

    const purchaseButton = $("#purchaseButton");
    if (!purchaseButton) return;
    purchaseButton.classList.toggle("laptop-cart-button", isLaptop);
    if (isLaptop) {
      purchaseButton.innerHTML = laptopCartIcon + "<span>В корзину</span>";
      purchaseButton.title = "Корзина будет подключена позже";
      purchaseButton.setAttribute("aria-label", "В корзину — функция будет подключена позже");
    } else {
      purchaseButton.textContent = "Купить";
      purchaseButton.removeAttribute("title");
      purchaseButton.removeAttribute("aria-label");
    }
  }

  function activateTab(name) {
    const pilotProduct = $("#productContent.laptop-pilot-v3");
    if (pilotProduct) {
      const specsPanel = $("#tabSpecs");
      const descriptionPanel = $("#tabDescription");
      const reviewsPanel = $("#tabReviews");
      if (specsPanel) specsPanel.hidden = false;
      if (descriptionPanel) descriptionPanel.hidden = false;
      if (reviewsPanel) reviewsPanel.hidden = true;
      return;
    }
    document.querySelectorAll(".product-tab").forEach((button) => {
      const active = button.dataset.tab === name;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== name;
    });
  }

  const categoryCopies = {
    "Моноблоки":{label:"Моноблоки",noun:"моноблок",genitive:"моноблока",url:"rgw_page_monoblocks.html"},
    "Ноутбуки":{label:"Ноутбуки",noun:"ноутбук",genitive:"ноутбука",url:"rgw_page_laptops.html"},
    "Мониторы":{label:"Мониторы",noun:"монитор",genitive:"монитора",url:"rgw_page_monitors.html"},
    "Видеокарты":{label:"Видеокарты",noun:"видеокарту",genitive:"видеокарты",url:"rgw_page_gpus.html"},
    "Процессоры":{label:"Процессоры",noun:"процессор",genitive:"процессора",url:"rgw_page_processors.html"},
    "SSD":{label:"SSD",noun:"накопитель SSD",genitive:"SSD",url:"rgw_page_ssd.html"},
    "Материнские платы":{label:"Материнские платы",noun:"материнскую плату",genitive:"материнской платы",url:"rgw_page_motherboards.html"},
    "Оперативная память":{label:"Оперативная память",noun:"оперативную память",genitive:"оперативной памяти",url:"rgw_page_ram.html"},
    "HDD":{label:"HDD",noun:"жёсткий диск",genitive:"жёсткого диска",url:"rgw_page_hdd.html"},
    "Корпуса":{label:"Корпуса",noun:"корпус",genitive:"корпуса",url:"rgw_page_cases.html"},
    "Блоки питания":{label:"Блоки питания",noun:"блок питания",genitive:"блока питания",url:"rgw_page_power_supplies.html"},
    "Охлаждение":{label:"Охлаждение",noun:"систему охлаждения",genitive:"системы охлаждения",url:"rgw_page_cooling.html"},
    "Точки доступа":{label:"Точки доступа",noun:"точку доступа",genitive:"точки доступа",url:"rgw_page_access_points.html"},
    "Переходники":{label:"Переходники",noun:"переходник",genitive:"переходника",url:"rgw_page_adapters.html"},
    "Аналоговые камеры":{label:"Аналоговые камеры",noun:"аналоговую камеру",genitive:"аналоговой камеры",url:"rgw_page_analog_cameras.html"},
    "Сумки и рюкзаки":{label:"Сумки и рюкзаки",noun:"сумку или рюкзак",genitive:"сумки или рюкзака",url:"rgw_page_bags.html"},
    "Кабели":{label:"Кабели",noun:"кабель",genitive:"кабеля",url:"rgw_page_cables.html"},
    "Картриджи":{label:"Картриджи",noun:"картридж",genitive:"картриджа",url:"rgw_page_cartridges.html"},
    "Коннекторы и розетки":{label:"Коннекторы и розетки",noun:"коннектор или розетку",genitive:"коннектора или розетки",url:"rgw_page_connectors_outlets.html"},
    "DVD-приводы":{label:"DVD-приводы",noun:"DVD-привод",genitive:"DVD-привода",url:"rgw_page_dvd_drives.html"},
    "Внешние HDD/SSD":{label:"Внешние HDD/SSD",noun:"внешний накопитель",genitive:"внешнего накопителя",url:"rgw_page_external_storage.html"},
    "Флешки":{label:"Флешки",noun:"флешку",genitive:"флешки",url:"rgw_page_flash_drives.html"},
    "Наушники":{label:"Наушники",noun:"наушники",genitive:"наушников",url:"rgw_page_headphones.html"},
    "Домофоны":{label:"Домофоны",noun:"домофон",genitive:"домофона",url:"rgw_page_intercoms.html"},
    "Инверторы":{label:"Инверторы",noun:"инвертор",genitive:"инвертора",url:"rgw_page_inverters.html"},
    "IP-камеры":{label:"IP-камеры",noun:"IP-камеру",genitive:"IP-камеры",url:"rgw_page_ip_cameras.html"},
    "IP-телефония":{label:"IP-телефония",noun:"IP-телефон",genitive:"IP-телефонии",url:"rgw_page_ip_telephony.html"},
    "Клавиатуры":{label:"Клавиатуры",noun:"клавиатуру",genitive:"клавиатуры",url:"rgw_page_keyboards.html"},
    "Карты памяти":{label:"Карты памяти",noun:"карту памяти",genitive:"карты памяти",url:"rgw_page_memory_cards.html"},
    "Mesh-системы":{label:"Mesh-системы",noun:"Mesh-систему",genitive:"Mesh-системы",url:"rgw_page_mesh.html"},
    "Мыши":{label:"Мыши",noun:"мышь",genitive:"мыши",url:"rgw_page_mice.html"},
    "Мини-АТС":{label:"Мини-АТС",noun:"мини-АТС",genitive:"мини-АТС",url:"rgw_page_mini_pbx.html"},
    "Сетевые аксессуары":{label:"Сетевые аксессуары",noun:"сетевой аксессуар",genitive:"сетевого аксессуара",url:"rgw_page_network_accessories.html"},
    "Сетевые кабели":{label:"Сетевые кабели",noun:"сетевой кабель",genitive:"сетевого кабеля",url:"rgw_page_network_cables.html"},
    "Сетевые карты":{label:"Сетевые карты",noun:"сетевую карту",genitive:"сетевой карты",url:"rgw_page_network_cards.html"},
    "Прочие аксессуары":{label:"Прочие аксессуары",noun:"аксессуар",genitive:"аксессуара",url:"rgw_page_other_accessories.html"},
    "Патч-панели":{label:"Патч-панели",noun:"патч-панель",genitive:"патч-панели",url:"rgw_page_patch_panels.html"},
    "Сетевые фильтры / пилоты":{label:"Сетевые фильтры / пилоты",noun:"сетевой фильтр",genitive:"сетевого фильтра",url:"rgw_page_power_strips.html"},
    "Расходные материалы":{label:"Расходные материалы",noun:"расходный материал",genitive:"расходного материала",url:"rgw_page_print_consumables.html"},
    "Принтеры и МФУ":{label:"Принтеры и МФУ",noun:"принтер или МФУ",genitive:"принтера или МФУ",url:"rgw_page_printers.html"},
    "Проекторы и экраны":{label:"Проекторы и экраны",noun:"проектор или экран",genitive:"проектора или экрана",url:"rgw_page_projectors_screens.html"},
    "Роутеры":{label:"Роутеры",noun:"роутер",genitive:"роутера",url:"rgw_page_routers.html"},
    "Серверные шкафы":{label:"Серверные шкафы",noun:"серверный шкаф",genitive:"серверного шкафа",url:"rgw_page_server_racks.html"},
    "Колонки":{label:"Колонки",noun:"колонку",genitive:"колонки",url:"rgw_page_speakers.html"},
    "Стабилизаторы":{label:"Стабилизаторы",noun:"стабилизатор",genitive:"стабилизатора",url:"rgw_page_stabilizers.html"},
    "Коммутаторы":{label:"Коммутаторы",noun:"коммутатор",genitive:"коммутатора",url:"rgw_page_switches.html"},
    "Системные блоки":{label:"Системные блоки",noun:"системный блок",genitive:"системного блока",url:"rgw_page_system_units.html"},
    "UPS":{label:"UPS",noun:"ИБП",genitive:"ИБП",url:"rgw_page_ups.html"},
    "Батареи для UPS":{label:"Батареи для UPS",noun:"батарею для UPS",genitive:"батареи для UPS",url:"rgw_page_ups_batteries.html"},
    "USB-хабы":{label:"USB-хабы",noun:"USB-хаб",genitive:"USB-хаба",url:"rgw_page_usb_hubs.html"},
    "Видеорегистраторы":{label:"Видеорегистраторы",noun:"видеорегистратор",genitive:"видеорегистратора",url:"rgw_page_video_recorders.html"},
    "Веб-камеры":{label:"Веб-камеры",noun:"веб-камеру",genitive:"веб-камеры",url:"rgw_page_webcams.html"},
    "Wi-Fi адаптеры":{label:"Wi-Fi адаптеры",noun:"Wi-Fi адаптер",genitive:"Wi-Fi адаптера",url:"rgw_page_wifi_adapters.html"},
    "Радиомосты":{label:"Радиомосты",noun:"радиомост",genitive:"радиомоста",url:"rgw_page_wireless_bridges.html"}
  };

  function categoryCopy(product) {
    const category = product.categoryName || product.category || "";
    return categoryCopies[category] || {label:category || "Каталог",noun:"товар",genitive:"товара",url:product.categoryUrl || "index.html"};
  }
  function emojiPlaceholder(product, copy) {
    const glyph = String(product.placeholder || "").trim();
    if (!glyph) return genericSvg;
    return '<svg viewBox="0 0 120 86" role="img" aria-label="Иконка ' + escapeHtml(copy.label) + '" xmlns="http://www.w3.org/2000/svg"><text x="60" y="59" text-anchor="middle" font-size="48">' + escapeHtml(glyph) + '</text></svg>';
  }

  function getProductImages(product) {
    const candidates = [
      ...(product.image ? [product.image] : []),
      ...(Array.isArray(product.images) ? product.images : [])
    ];
    return [...new Set(candidates.filter((value) => typeof value === "string" && value.trim()))];
  }

  function placeholderFor(product, copy) {
    if (copy.label === "Моноблоки") return monoSvg;
    if (copy.label === "Ноутбуки") return laptopSvg;
    if (copy.label === "Видеокарты") return gpuSvg;
    if (copy.label === "Процессоры") return cpuSvg;
    if (copy.label === "SSD") return ssdSvg;
    if (copy.label === "Материнские платы") return motherboardSvg;
    if (copy.label === "Оперативная память") return ramSvg;
    if (copy.label === "HDD") return hddSvg;
    if (copy.label === "Корпуса" || copy.label === "Системные блоки") return caseSvg;
    if (copy.label === "Блоки питания") return psuSvg;
    if (copy.label === "Охлаждение") return coolingSvg;
    return emojiPlaceholder(product, copy);
  }

  function liveCatalogDetails(product) {
    return window.AKSCatalogData?.get(product.id) || null;
  }


  function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
  }

  function galleryElements() {
    return {
      visual: $("#productVisual"),
      mainImage: document.querySelector("#productVisual img[data-gallery-main]"),
      thumbnails: $("#productThumbnails"),
      lightbox: $("#productLightbox"),
      lightboxStage: $("#productLightboxStage"),
      lightboxImage: $("#productLightboxImage"),
      lightboxThumbs: $("#productLightboxThumbnails"),
      magnifier: $("#productMagnifier"),
      magnifierImage: document.querySelector("#productMagnifier img")
    };
  }

  function setMainGalleryImage(index) {
    if (!galleryState.images.length) return;
    const normalizedIndex = (index + galleryState.images.length) % galleryState.images.length;
    galleryState.currentIndex = normalizedIndex;
    const elements = galleryElements();
    if (elements.mainImage) {
      elements.mainImage.src = galleryState.images[normalizedIndex];
      elements.mainImage.alt = galleryState.productName + " — фото " + (normalizedIndex + 1);
      elements.mainImage.dataset.galleryIndex = String(normalizedIndex);
    }
    document.querySelectorAll(".product-thumb").forEach((thumb, thumbIndex) => {
      const active = thumbIndex === normalizedIndex;
      thumb.classList.toggle("active", active);
      thumb.setAttribute("aria-current", active ? "true" : "false");
    });
    if (elements.magnifierImage) elements.magnifierImage.src = galleryState.images[normalizedIndex];
    hideMagnifier();
  }

  function updateLightboxTransform() {
    const elements = galleryElements();
    if (!elements.lightboxImage || !elements.lightboxStage) return;
    const baseWidth = elements.lightboxImage.offsetWidth;
    const baseHeight = elements.lightboxImage.offsetHeight;
    const maxX = Math.max(0, (baseWidth * galleryState.lightboxZoom - elements.lightboxStage.clientWidth) / 2);
    const maxY = Math.max(0, (baseHeight * galleryState.lightboxZoom - elements.lightboxStage.clientHeight) / 2);
    galleryState.panX = clamp(galleryState.panX, -maxX, maxX);
    galleryState.panY = clamp(galleryState.panY, -maxY, maxY);
    elements.lightboxImage.style.transform =
      "translate3d(" + galleryState.panX + "px," + galleryState.panY + "px,0) scale(" + galleryState.lightboxZoom + ")";
    elements.lightboxStage.classList.toggle("is-zoomed", galleryState.lightboxZoom > 1.02);
    const resetButton = document.querySelector('.product-lightbox-control[data-action="reset"]');
    if (resetButton) resetButton.textContent = Math.round(galleryState.lightboxZoom * 100) + "%";
  }

  function resetLightboxTransform() {
    galleryState.lightboxZoom = 1;
    galleryState.panX = 0;
    galleryState.panY = 0;
    galleryState.drag = null;
    galleryState.pinch = null;
    updateLightboxTransform();
  }

  function setLightboxZoom(nextZoom) {
    galleryState.lightboxZoom = clamp(Number(nextZoom) || 1, 1, 3);
    if (galleryState.lightboxZoom <= 1.02) {
      galleryState.panX = 0;
      galleryState.panY = 0;
    }
    updateLightboxTransform();
  }

  function updateLightboxThumbnails() {
    const elements = galleryElements();
    if (!elements.lightboxThumbs) return;
    elements.lightboxThumbs.innerHTML = galleryState.images.map((src, index) =>
      '<button class="product-lightbox-thumb' + (index === galleryState.currentIndex ? ' active' : '') +
      '" type="button" data-lightbox-index="' + index + '" aria-label="Открыть фото ' + (index + 1) +
      '" aria-current="' + (index === galleryState.currentIndex ? 'true' : 'false') + '">' +
      '<img src="' + escapeHtml(src) + '" alt="" loading="lazy" decoding="async"></button>'
    ).join("");
    elements.lightboxThumbs.hidden = galleryState.images.length < 2;
  }

  function updateLightboxView() {
    const elements = galleryElements();
    if (!elements.lightboxImage) return;
    const src = galleryState.images[galleryState.currentIndex];
    elements.lightboxImage.src = src || "";
    elements.lightboxImage.alt = galleryState.productName + " — фото " + (galleryState.currentIndex + 1);
    const counter = $("#productLightboxCounter");
    if (counter) counter.textContent = (galleryState.currentIndex + 1) + " / " + galleryState.images.length;
    const title = $("#productLightboxTitle");
    if (title) title.textContent = galleryState.productName;
    updateLightboxThumbnails();
    resetLightboxTransform();
  }

  function lockPageScroll() {
    const body = document.body;
    galleryState.scrollY = window.scrollY;
    galleryState.previousBodyOverflow = body.style.overflow;
    galleryState.previousBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    body.classList.add("product-lightbox-open");
    body.style.overflow = "hidden";
    if (scrollbarWidth) body.style.paddingRight = scrollbarWidth + "px";
  }

  function unlockPageScroll() {
    const body = document.body;
    body.classList.remove("product-lightbox-open");
    body.style.overflow = galleryState.previousBodyOverflow;
    body.style.paddingRight = galleryState.previousBodyPaddingRight;
    window.scrollTo(0, galleryState.scrollY);
  }

  function openLightbox(index) {
    if (!galleryState.images.length) return;
    const elements = galleryElements();
    if (!elements.lightbox) return;
    if (galleryState.closeTimer) {
      clearTimeout(galleryState.closeTimer);
      galleryState.closeTimer = null;
    }
    galleryState.previousFocus = document.activeElement;
    galleryState.currentIndex = (index + galleryState.images.length) % galleryState.images.length;
    galleryState.lightboxOpen = true;
    updateLightboxView();
    elements.lightbox.hidden = false;
    elements.lightbox.setAttribute("aria-hidden", "false");
    lockPageScroll();
    window.requestAnimationFrame(() => elements.lightbox.classList.add("is-open"));
    const closeButton = $("#productLightboxClose");
    if (closeButton) closeButton.focus({preventScroll:true});
  }

  function closeLightbox() {
    const elements = galleryElements();
    if (!elements.lightbox || !galleryState.lightboxOpen) return;
    galleryState.lightboxOpen = false;
    galleryState.activePointers.clear();
    galleryState.drag = null;
    galleryState.pinch = null;
    elements.lightbox.classList.remove("is-open");
    elements.lightbox.setAttribute("aria-hidden", "true");
    unlockPageScroll();
    galleryState.closeTimer = window.setTimeout(() => {
      if (!galleryState.lightboxOpen) elements.lightbox.hidden = true;
    }, 210);
    if (galleryState.previousFocus && typeof galleryState.previousFocus.focus === "function") {
      galleryState.previousFocus.focus({preventScroll:true});
    }
  }

  function moveLightbox(delta) {
    if (!galleryState.images.length) return;
    setMainGalleryImage(galleryState.currentIndex + delta);
    updateLightboxView();
  }

  function showMagnifier(clientX, clientY) {
    const elements = galleryElements();
    if (!elements.visual || !elements.mainImage || !elements.magnifier || !elements.magnifierImage) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const imageRect = elements.mainImage.getBoundingClientRect();
    if (!imageRect.width || !imageRect.height ||
        clientX < imageRect.left || clientX > imageRect.right ||
        clientY < imageRect.top || clientY > imageRect.bottom) {
      hideMagnifier();
      return;
    }
    const boxWidth = elements.magnifier.offsetWidth || 350;
    const boxHeight = elements.magnifier.offsetHeight || 350;
    const preferredLeft = imageRect.right + 18;
    if (window.innerWidth - preferredLeft < boxWidth + 12) {
      hideMagnifier();
      return;
    }
    const left = clamp(preferredLeft, 12, window.innerWidth - boxWidth - 12);
    const top = clamp(imageRect.top, 12, window.innerHeight - boxHeight - 12);
    const percentX = (clientX - imageRect.left) / imageRect.width;
    const percentY = (clientY - imageRect.top) / imageRect.height;
    const scale = 2.4;
    const scaledWidth = imageRect.width * scale;
    const scaledHeight = imageRect.height * scale;
    elements.magnifier.style.left = left + "px";
    elements.magnifier.style.top = top + "px";
    elements.magnifierImage.src = galleryState.images[galleryState.currentIndex];
    elements.magnifierImage.style.width = scaledWidth + "px";
    elements.magnifierImage.style.height = scaledHeight + "px";
    elements.magnifierImage.style.left = (boxWidth / 2 - percentX * scaledWidth) + "px";
    elements.magnifierImage.style.top = (boxHeight / 2 - percentY * scaledHeight) + "px";
    elements.magnifier.classList.add("is-visible");
  }

  function hideMagnifier() {
    const magnifier = $("#productMagnifier");
    if (magnifier) magnifier.classList.remove("is-visible");
  }

  function startLightboxPointer(event) {
    const elements = galleryElements();
    if (!elements.lightboxStage || event.target.closest("button")) return;
    event.preventDefault();
    elements.lightboxStage.setPointerCapture?.(event.pointerId);
    galleryState.activePointers.set(event.pointerId, {
      id:event.pointerId,
      type:event.pointerType,
      x:event.clientX,
      y:event.clientY,
      startX:event.clientX,
      startY:event.clientY,
      startTime:Date.now()
    });
    if (galleryState.activePointers.size >= 2) {
      const points = [...galleryState.activePointers.values()];
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      galleryState.pinch = {
        startDistance:Math.max(1, distance),
        startZoom:galleryState.lightboxZoom
      };
      galleryState.drag = null;
    } else {
      galleryState.drag = {
        id:event.pointerId,
        startX:event.clientX,
        startY:event.clientY,
        startTime:Date.now(),
        startPanX:galleryState.panX,
        startPanY:galleryState.panY,
        moved:false
      };
    }
  }

  function moveLightboxPointer(event) {
    const elements = galleryElements();
    const point = galleryState.activePointers.get(event.pointerId);
    if (!point || !elements.lightboxStage) return;
    point.x = event.clientX;
    point.y = event.clientY;
    if (galleryState.activePointers.size >= 2 && galleryState.pinch) {
      const points = [...galleryState.activePointers.values()];
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      setLightboxZoom(galleryState.pinch.startZoom * distance / galleryState.pinch.startDistance);
      return;
    }
    if (!galleryState.drag || galleryState.drag.id !== event.pointerId || galleryState.lightboxZoom <= 1.02) return;
    const dx = event.clientX - galleryState.drag.startX;
    const dy = event.clientY - galleryState.drag.startY;
    galleryState.drag.moved = galleryState.drag.moved || Math.abs(dx) > 4 || Math.abs(dy) > 4;
    galleryState.panX = galleryState.drag.startPanX + dx;
    galleryState.panY = galleryState.drag.startPanY + dy;
    updateLightboxTransform();
  }

  function endLightboxPointer(event) {
    const point = galleryState.activePointers.get(event.pointerId);
    if (!point) return;
    galleryState.activePointers.delete(event.pointerId);
    const drag = galleryState.drag && galleryState.drag.id === event.pointerId ? galleryState.drag : null;
    const dx = event.clientX - point.startX;
    const dy = event.clientY - point.startY;
    const duration = Date.now() - point.startTime;
    const wasPinching = Boolean(galleryState.pinch);
    if (galleryState.activePointers.size >= 1) {
      const remaining = [...galleryState.activePointers.values()][0];
      galleryState.pinch = null;
      galleryState.drag = {
        id:remaining.id,
        startX:remaining.x,
        startY:remaining.y,
        startTime:Date.now(),
        startPanX:galleryState.panX,
        startPanY:galleryState.panY,
        moved:false
      };
    } else {
      galleryState.pinch = null;
      galleryState.drag = null;
      if (!wasPinching && point.type === "touch" && galleryState.lightboxZoom <= 1.02 &&
          duration < 700 && Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy)) {
        moveLightbox(dx < 0 ? 1 : -1);
        galleryState.lastTap = null;
        return;
      }
      if (!wasPinching && point.type === "touch" && duration < 280 &&
          Math.hypot(dx, dy) < 18) {
        const now = Date.now();
        if (galleryState.lastTap && now - galleryState.lastTap.time < 340 &&
            Math.hypot(event.clientX - galleryState.lastTap.x, event.clientY - galleryState.lastTap.y) < 28) {
          setLightboxZoom(galleryState.lightboxZoom > 1.02 ? 1 : 2.2);
          galleryState.lastTap = null;
        } else {
          galleryState.lastTap = {time:now,x:event.clientX,y:event.clientY};
        }
      }
    }
    elementsReleasePointer(event);
  }

  function elementsReleasePointer(event) {
    const stage = $("#productLightboxStage");
    if (stage && stage.hasPointerCapture?.(event.pointerId)) stage.releasePointerCapture(event.pointerId);
  }

  function initLightboxInteractions() {
    const elements = galleryElements();
    if (!elements.lightbox || !elements.lightboxStage) return;
    const close = () => closeLightbox();
    document.querySelectorAll("[data-lightbox-close]").forEach((node) => node.addEventListener("click", close));
    $("#productLightboxClose")?.addEventListener("click", close);
    elements.lightboxThumbs?.addEventListener("click", (event) => {
      const thumb = event.target.closest("[data-lightbox-index]");
      if (!thumb) return;
      setMainGalleryImage(Number(thumb.dataset.lightboxIndex));
      updateLightboxView();
    });
    elements.lightboxStage.addEventListener("pointerdown", startLightboxPointer);
    elements.lightboxStage.addEventListener("pointermove", moveLightboxPointer);
    elements.lightboxStage.addEventListener("pointerup", endLightboxPointer);
    elements.lightboxStage.addEventListener("pointercancel", endLightboxPointer);
    elements.lightboxStage.addEventListener("wheel", (event) => {
      event.preventDefault();
      setLightboxZoom(galleryState.lightboxZoom + (event.deltaY < 0 ? .25 : -.25));
    }, {passive:false});
    elements.lightboxStage.addEventListener("dblclick", (event) => {
      if (event.target.closest("button")) return;
      event.preventDefault();
      setLightboxZoom(galleryState.lightboxZoom > 1.02 ? 1 : 2.2);
    });
    document.querySelectorAll(".product-lightbox-control").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.action;
        if (action === "zoom-in") setLightboxZoom(galleryState.lightboxZoom + .25);
        if (action === "zoom-out") setLightboxZoom(galleryState.lightboxZoom - .25);
        if (action === "reset") setLightboxZoom(1);
        if (action === "previous") moveLightbox(-1);
        if (action === "next") moveLightbox(1);
      });
    });
    document.querySelectorAll(".product-lightbox-arrow").forEach((button) => {
      button.addEventListener("click", () => moveLightbox(button.classList.contains("next") ? 1 : -1));
    });
    elements.lightboxImage?.addEventListener("load", updateLightboxTransform);
    window.addEventListener("resize", () => {
      updateLightboxTransform();
      hideMagnifier();
    });
    document.addEventListener("keydown", (event) => {
      if (!galleryState.lightboxOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveLightbox(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveLightbox(1);
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setLightboxZoom(galleryState.lightboxZoom + .25);
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        setLightboxZoom(galleryState.lightboxZoom - .25);
      }
    });
  }

  function renderProductGallery(product, images) {
    const visual = $("#productVisual");
    const gallery = document.querySelector(".product-gallery");
    const thumbnails = $("#productThumbnails");
    galleryState.images = images;
    galleryState.productName = product.name;
    galleryState.currentIndex = 0;
    if (gallery) gallery.classList.toggle("no-thumbnails", images.length === 0);
    if (thumbnails) {
      thumbnails.innerHTML = images.map((src, index) =>
        '<button class="product-thumb' + (index === 0 ? ' active' : '') + '" type="button" data-image-src="' +
        escapeHtml(src) + '" aria-current="' + (index === 0 ? 'true' : 'false') + '" aria-label="Показать фото ' + (index + 1) + '">' +
        '<img src="' + escapeHtml(src) + '" alt="" loading="lazy" decoding="async"></button>'
      ).join("");
      thumbnails.hidden = images.length === 0;
    }
    if (visual && images.length) {
      visual.classList.add("has-gallery");
      visual.setAttribute("role", "button");
      visual.setAttribute("tabindex", "0");
      visual.setAttribute("aria-label", "Открыть галерею фотографий товара");
      visual.innerHTML = '<img data-gallery-main data-gallery-index="0" src="' + escapeHtml(images[0]) + '" alt="' +
        escapeHtml(product.name + " — фото 1") + '" loading="eager" decoding="async"><button class="product-zoom-trigger" type="button" aria-label="Увеличить фотографию">' +
        zoomSvg + '</button>';
    } else if (visual) {
      visual.classList.remove("has-gallery");
      visual.removeAttribute("role");
      visual.removeAttribute("tabindex");
      visual.removeAttribute("aria-label");
      const copy = categoryCopy(product);
      const placeholderSvg = placeholderFor(product, copy);
      visual.innerHTML = '<div class="product-placeholder"><div class="product-placeholder-icon" aria-hidden="true">' +
        placeholderSvg + '</div><div class="product-placeholder-caption">Изображение товара</div></div>';
    }
  }

  function initGalleryInteractions() {
    const elements = galleryElements();
    if (!elements.visual) return;
    if (galleryState.images.length) {
      elements.visual.addEventListener("click", (event) => {
        if (event.target.closest(".product-zoom-trigger") || event.target.closest("img[data-gallery-main]")) {
          openLightbox(galleryState.currentIndex);
        }
      });
      elements.visual.addEventListener("keydown", (event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button")) {
          event.preventDefault();
          openLightbox(galleryState.currentIndex);
        }
      });
      elements.visual.addEventListener("pointerenter", (event) => showMagnifier(event.clientX, event.clientY));
      elements.visual.addEventListener("pointermove", (event) => showMagnifier(event.clientX, event.clientY));
      elements.visual.addEventListener("pointerleave", hideMagnifier);
      elements.thumbnails?.addEventListener("click", (event) => {
        const thumb = event.target.closest("[data-image-src]");
        if (!thumb) return;
        const index = [...elements.thumbnails.querySelectorAll("[data-image-src]")].indexOf(thumb);
        if (index >= 0) setMainGalleryImage(index);
      });
    }
    initLightboxInteractions();
  }

  function render(product) {
    document.title = product.name + " — АКС";
    const setText = (selector, value) => {
      const node = $(selector);
      if (node) node.textContent = value;
    };
    const copy = categoryCopy(product);
    const productContent = $("#productContent");
    applyProductCardVariant(product, copy);
    setText("#productBreadcrumb", product.name);
    setText("#productBrand", product.brand);
    setText("#productBrandMark", product.brand);
    setText("#productName", product.name);
    const categoryLink = $("#productCategoryLink");
    if (categoryLink) {
      categoryLink.textContent = copy.label;
      categoryLink.href = product.categoryUrl || copy.url;
    }
    renderLaptopPilotDescription(product, copy);

    const identifiers = product.identifiers || {};
    const modelParts = [identifiers.modelNumber, identifiers.machineType, identifiers.partNumber, identifiers.family].filter(Boolean);
    setText("#productSku", "Код товара: " + product.sku +
      (modelParts.length ? " · Модель/платформа: " + modelParts.join(" · ") : ""));
    const liveDetails = liveCatalogDetails(product);
    const purchaseNote = $(".purchase-note");
    const priceNode = $(".price-placeholder");
    const purchaseRow = $(".purchase-row");
    if (liveDetails) window.AKSCatalogData?.applyPriceNode(priceNode, liveDetails);
    else if (priceNode) {
      priceNode.textContent = "";
      priceNode.hidden = true;
      priceNode.classList.add("aks-live-price-hidden");
    }
    const hasPrice = Boolean(liveDetails?.hasPrice);
    if (purchaseRow) purchaseRow.hidden = !hasPrice;
    if (purchaseNote) {
      purchaseNote.hidden = !hasPrice;
      if (hasPrice) purchaseNote.textContent = "Актуальная цена из каталога АКС.";
    }
    const availabilityNode = $("#productAvailability");
    if (liveDetails) window.AKSCatalogData?.applyStockNode(availabilityNode, liveDetails);
    else if (availabilityNode) {
      availabilityNode.textContent = "Нет в наличии";
      availabilityNode.dataset.aksStockState = "unavailable";
    }
    const contactLink = $(".contact-link");
    if (window.AKSCatalogData) window.AKSCatalogData.applyContactNode(contactLink, liveDetails);
    else if (contactLink) {
      contactLink.hidden = true;
      contactLink.classList.add("aks-stock-contact-hidden");
    }

    const images = getProductImages(product);
    renderProductGallery(product, images);

    renderMainSpecs(product);
    renderFullSpecs(product);

    const productStatus = $("#productStatus");
    if (productStatus) productStatus.hidden = true;
    if (productContent) productContent.hidden = false;
  }

  function initInteractions() {
    document.querySelectorAll(".product-tab").forEach((button) => {
      button.addEventListener("click", () => activateTab(button.dataset.tab));
    });
    const allSpecsLink = $("#allSpecsLink");
    if (allSpecsLink) allSpecsLink.addEventListener("click", () => {
      activateTab("specs");
      const fullSpecs = $("#fullSpecs");
      if (fullSpecs) fullSpecs.scrollIntoView({behavior:"smooth", block:"start"});
    });
    initGalleryInteractions();
  }

  async function init() {
    const id = new URLSearchParams(window.location.search).get("id");
    if (!id) {
      setError("Товар не найден. Откройте карточку из каталога.");
      return;
    }
    try {
      const response = await fetch("products.json", {cache:"no-store"});
      if (!response.ok) throw new Error("products.json: " + response.status);
      state.products = await response.json();
      state.byId = new Map(state.products.map((product) => [product.id, product]));
      const product = state.byId.get(id);
      if (!product) {
        setError("Товар не найден.");
        return;
      }
      const catalogReady = window.AKSCatalogDataReady || window.AKSCatalogData?.ready;
      if (catalogReady) await Promise.resolve(catalogReady).catch((catalogError) => {
        console.warn("Live catalog data unavailable:", catalogError);
      });
      render(product);
      try {
        initInteractions();
      } catch (interactionError) {
        console.warn("Product interactions unavailable:", interactionError);
      }
    } catch (error) {
      console.error(error);
      setError("Не удалось загрузить карточку товара: " + (error && error.message ? error.message : String(error)));
    }
  }

  init();
})();
