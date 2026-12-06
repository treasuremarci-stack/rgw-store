(() => {
  "use strict";

  if (window.AKS_COMPARE_DISABLED === true || window.AKSCompare) return;

  const STORAGE_KEY = "aks_compare_selection_v1";
  const MAX_PRODUCTS = 4;
  const COMPARE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="7" height="14" rx="1.5"></rect><rect x="13" y="5" width="7" height="14" rx="1.5"></rect><path d="M7.5 9h0M16.5 9h0"></path></svg>';
  const HEART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"></path></svg>';
  const EMPTY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="7" height="14" rx="1.5"></rect><rect x="13" y="5" width="7" height="14" rx="1.5"></rect><path d="M7.5 9h0M16.5 9h0"></path></svg>';

  let products = [];
  let byId = new Map();
  let selectedIds = [];
  let selectedCategory = "";
  let toastTimer = 0;
  let productsReady = false;

  const isComparePage = /(?:^|\/)compare\.html$/i.test(window.location.pathname);

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
    }[character]));
  }

  function categoryOf(product) {
    return String(product?.categoryName || product?.category || "").trim();
  }

  function imageOf(product) {
    const candidates = [
      ...(Array.isArray(product?.images) ? product.images : []),
      product?.image
    ];
    return candidates.find((value) => typeof value === "string" && value.trim()) || "";
  }

  function productIdFromCard(card) {
    if (card.dataset.productId) return card.dataset.productId;
    const link = card.querySelector('a[href*="product.html?id="]');
    if (!link) return "";
    try {
      return new URL(link.getAttribute("href"), window.location.href).searchParams.get("id") || "";
    } catch (error) {
      return "";
    }
  }

  function readStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {ids: [], category: ""};
      const value = JSON.parse(raw);
      if (Array.isArray(value)) return {ids: value, category: ""};
      return {
        ids: Array.isArray(value?.ids) ? value.ids : [],
        category: typeof value?.category === "string" ? value.category : ""
      };
    } catch (error) {
      return {ids: [], category: ""};
    }
  }

  function writeStorage(announce = true) {
    const payload = JSON.stringify({ids: selectedIds, category: selectedCategory});
    try {
      window.localStorage.setItem(STORAGE_KEY, payload);
    } catch (error) {
      // The in-memory selection still works when browser storage is blocked.
    }
    if (announce) {
      window.dispatchEvent(new CustomEvent("aks:compare-changed", {
        detail: {ids: selectedIds.slice(), category: selectedCategory}
      }));
    }
  }

  function hydrateSelection() {
    const stored = readStorage();
    const validIds = stored.ids
      .filter((id, index, list) => typeof id === "string" && list.indexOf(id) === index && byId.has(id))
      .slice(0, MAX_PRODUCTS);
    const categories = [...new Set(validIds.map((id) => categoryOf(byId.get(id))).filter(Boolean))];
    if (categories.length > 1) {
      selectedIds = validIds.filter((id) => categoryOf(byId.get(id)) === categories[0]);
      selectedCategory = categories[0];
    } else {
      selectedIds = validIds;
      selectedCategory = categories[0] || stored.category || "";
    }
    if (!selectedIds.length) selectedCategory = "";
    if (selectedIds.length && !selectedCategory) selectedCategory = categoryOf(byId.get(selectedIds[0]));
    writeStorage(false);
  }

  function liveDetails(product) {
    const details = window.AKSCatalogData?.get(product?.id);
    return details || {priceText: "Цена уточняется", availability: "Наличие уточняется"};
  }

  async function loadProducts() {
    const catalogReady = window.AKSCatalogDataReady || window.AKSCatalogData?.ready;
    if (catalogReady) await Promise.resolve(catalogReady).catch(() => undefined);
    if (Array.isArray(window.AKSCatalogData?.products) && window.AKSCatalogData.products.length) {
      return window.AKSCatalogData.products;
    }
    try {
      const response = await fetch("products.json", {cache: "no-store"});
      if (!response.ok) throw new Error("products.json: " + response.status);
      const value = await response.json();
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn("Не удалось загрузить данные сравнения", error);
      return [];
    }
  }

  function ensureToast() {
    let toast = document.getElementById("aksCompareToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "aksCompareToast";
      toast.className = "aks-compare-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    return toast;
  }

  function showToast(message) {
    const toast = ensureToast();
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function ensureDock() {
    if (document.getElementById("aksCompareDock")) return;
    const dock = document.createElement("aside");
    dock.id = "aksCompareDock";
    dock.className = "aks-compare-dock";
    dock.hidden = true;
    dock.setAttribute("aria-label", "Сравнение товаров");
    dock.innerHTML = '<div class="aks-compare-dock-copy"><div class="aks-compare-dock-title"><span class="aks-compare-count">0</span><span>Сравнение товаров</span></div><span class="aks-compare-dock-caption">Выберите от 2 до 4 товаров одной категории</span></div><div class="aks-compare-dock-actions"><button class="aks-compare-clear" type="button">Очистить</button><button class="aks-compare-open" type="button" disabled>Сравнить</button></div>';
    document.body.appendChild(dock);
    dock.querySelector(".aks-compare-clear").addEventListener("click", clearSelection);
    dock.querySelector(".aks-compare-open").addEventListener("click", openCompare);
  }

  function updateDock() {
    const dock = document.getElementById("aksCompareDock");
    if (!dock) return;
    const count = selectedIds.length;
    dock.hidden = isComparePage || count === 0;
    const countNode = dock.querySelector(".aks-compare-count");
    const caption = dock.querySelector(".aks-compare-dock-caption");
    const open = dock.querySelector(".aks-compare-open");
    if (countNode) countNode.textContent = String(count);
    if (caption) caption.textContent = count < 2 ? "Добавьте ещё один товар этой категории" : "Готово к сравнению";
    if (open) {
      open.disabled = count < 2;
      open.title = count < 2 ? "Добавьте минимум два товара" : "Открыть сравнение";
    }
  }

  function updateToggle(button, id) {
    const selected = selectedIds.includes(id);
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.setAttribute("aria-label", selected ? "Убрать из сравнения" : "Добавить к сравнению");
    button.dataset.tooltip = selected ? "Убрать из сравнения" : "Добавить к сравнению";
    button.title = selected ? "Убрать из сравнения" : "Добавить к сравнению";
  }

  function enhanceCard(card) {
    const id = productIdFromCard(card);
    if (!id || !byId.has(id)) return;
    const imageHost = card.querySelector(".product-image");
    if (!imageHost || imageHost.querySelector(".aks-compare-toggle")) return;
    imageHost.classList.add("aks-compare-image-host");
    const button = document.createElement("button");
    button.className = "aks-compare-toggle";
    button.type = "button";
    button.dataset.compareId = id;
    button.innerHTML = COMPARE_ICON;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleProduct(id);
    });
    imageHost.appendChild(button);
    updateToggle(button, id);
  }

  function enhanceCards() {
    document.querySelectorAll(".product-card").forEach(enhanceCard);
  }

  function enhanceProductPage() {
    const id = new URLSearchParams(window.location.search).get("id");
    const product = byId.get(id);
    const heading = document.querySelector(".product-heading");
    if (!product || !heading || heading.querySelector(".aks-product-compare-control")) return;
    const button = document.createElement("button");
    button.className = "aks-product-compare-control";
    button.type = "button";
    button.dataset.compareId = id;
    button.innerHTML = COMPARE_ICON + "<span></span>";
    button.addEventListener("click", () => toggleProduct(id));
    heading.appendChild(button);
    updateProductButton(button, id);
  }

  function updateProductButton(button, id) {
    const selected = selectedIds.includes(id);
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    const label = button.querySelector("span");
    if (label) label.textContent = selected ? "Убрать из сравнения" : "Добавить к сравнению";
    button.title = selected ? "Убрать из сравнения" : "Добавить к сравнению";
  }

  function refreshControls() {
    document.querySelectorAll(".aks-compare-toggle[data-compare-id]").forEach((button) => updateToggle(button, button.dataset.compareId));
    document.querySelectorAll(".aks-product-compare-control[data-compare-id]").forEach((button) => updateProductButton(button, button.dataset.compareId));
    updateDock();
  }

  function persistAndRefresh() {
    writeStorage();
    refreshControls();
    if (isComparePage) renderComparePage();
  }

  function toggleProduct(id) {
    const product = byId.get(id);
    if (!product) return;
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter((selectedId) => selectedId !== id);
      if (!selectedIds.length) selectedCategory = "";
      persistAndRefresh();
      return;
    }
    const category = categoryOf(product);
    if (selectedIds.length && category !== selectedCategory) {
      showToast("Сравнивать можно только товары одной категории. Очистите текущий список.");
      return;
    }
    if (selectedIds.length >= MAX_PRODUCTS) {
      showToast("Можно выбрать не более 4 товаров для сравнения.");
      return;
    }
    selectedIds = [...selectedIds, id];
    selectedCategory = category;
    persistAndRefresh();
  }

  function clearSelection() {
    if (!selectedIds.length) return;
    selectedIds = [];
    selectedCategory = "";
    persistAndRefresh();
  }

  function openCompare() {
    if (selectedIds.length < 2) {
      showToast("Добавьте минимум два товара одной категории.");
      return;
    }
    window.location.href = "compare.html";
  }

  function normalizeLabel(label) {
    const source = String(label || "").replace(/\s+/g, " ").trim();
    const lower = source.toLocaleLowerCase("ru-RU");
    const aliases = {
      "модель/платформа":"Модель",
      "платформа":"Модель",
      "модель":"Модель",
      "объем":"Объём",
      "объём":"Объём",
      "емкость":"Объём",
      "ёмкость":"Объём",
      "частота экрана":"Частота обновления",
      "частота обновления":"Частота обновления",
      "операционная система":"ОС",
      "ос":"ОС",
      "интерфейс подключения":"Интерфейс",
      "форм-фактор":"Форм-фактор"
    };
    return aliases[lower] || source || "Характеристика";
  }

  function normalizeValue(value) {
    let result = String(value ?? "").replace(/\s+/g, " ").trim();
    result = result.replace(/(\d[\d.,]*)\s*(gb|gib)\b/gi, "$1 ГБ");
    result = result.replace(/(\d[\d.,]*)\s*(tb|tib)\b/gi, "$1 ТБ");
    result = result.replace(/(\d[\d.,]*)\s*(mhz)\b/gi, "$1 МГц");
    result = result.replace(/(\d[\d.,]*)\s*(ghz)\b/gi, "$1 ГГц");
    result = result.replace(/(\d[\d.,]*)\s*(hz)\b/gi, "$1 Гц");
    result = result.replace(/(\d[\d.,]*)\s*(w)\b/gi, "$1 Вт");
    result = result.replace(/\s*×\s*/g, " × ");
    return result;
  }

  function canonicalValue(value) {
    return normalizeValue(value).toLocaleLowerCase("ru-RU").replace(/ё/g, "е").replace(/[\s,;:]+/g, " ").trim();
  }

  const CATEGORY_PRIORITY = {
    "Ноутбуки":["Модель","Процессор","Графика","Оперативная память","Накопитель","Экран","Частота обновления","ОС","Интерфейсы","Питание","Габариты и вес","Бренд"],
    "Моноблоки":["Модель","Процессор","Графика","Оперативная память","Накопитель","Экран","ОС","Бренд"],
    "Видеокарты":["Модель","Графика","Видеопамять","Объём","Тип памяти","Шина памяти","Интерфейс","Видеовыходы","Бренд"],
    "Процессоры":["Модель","Ядра/потоки","Частота","Кэш","Сокет","Графика","Память","Бренд"],
    "Материнские платы":["Модель","Чипсет","Сокет","Тип памяти","Форм-фактор","Слоты памяти","Беспроводная сеть","Бренд"],
    "Оперативная память":["Модель","Тип памяти","Объём","Частота","Форм-фактор","Задержка","Бренд"],
    "SSD":["Модель","Объём","Интерфейс","Форм-фактор","Скорость чтения","Скорость записи","Бренд"],
    "HDD":["Модель","Серия","Объём","Форм-фактор","Интерфейс","Назначение","Бренд"],
    "Мониторы":["Модель","Диагональ","Разрешение","Частота обновления","Тип матрицы","Время отклика","Интерфейс","Бренд"],
    "Корпуса":["Модель","Форм-фактор","Цвет","Вентиляторы","Поддержка радиатора","Бренд"],
    "Блоки питания":["Модель","Мощность","Стандарт","Сертификат","Модульность","Бренд"],
    "Охлаждение":["Модель","Тип охлаждения","Размер радиатора","Совместимость","Подсветка","Бренд"]
  };

  const CATEGORY_GROUPS = {
    "Ноутбуки": {
      "Модель":"Основное", "Бренд":"Основное", "ОС":"Основное",
      "Процессор":"Производительность", "Графика":"Производительность",
      "Оперативная память":"Память и накопитель", "Накопитель":"Память и накопитель",
      "Экран":"Экран и мультимедиа", "Частота обновления":"Экран и мультимедиа",
      "Интерфейсы":"Подключения", "Сеть":"Подключения",
      "Питание":"Корпус и питание", "Габариты и вес":"Корпус и питание"
    },
    "Видеокарты": {
      "Модель":"Основное", "Бренд":"Основное", "Графика":"Графический процессор",
      "Видеопамять":"Память", "Объём":"Память", "Тип памяти":"Память", "Шина памяти":"Память",
      "Интерфейс":"Подключения", "Видеовыходы":"Подключения"
    },
    "Мониторы": {
      "Модель":"Основное", "Бренд":"Основное", "Диагональ":"Экран",
      "Разрешение":"Экран", "Тип матрицы":"Экран", "Частота обновления":"Экран",
      "Время отклика":"Экран", "Интерфейс":"Подключения"
    },
    "Оперативная память": {
      "Модель":"Основное", "Бренд":"Основное", "Тип памяти":"Память",
      "Объём":"Память", "Частота":"Память", "Форм-фактор":"Конструкция",
      "Задержка":"Параметры модуля", "Тайминги":"Параметры модуля", "Напряжение":"Параметры модуля",
      "Комплект":"Параметры модуля", "Интерфейс":"Конструкция"
    },
    "Материнские платы": {
      "Модель":"Основное", "Бренд":"Основное", "Чипсет":"Платформа", "Сокет":"Платформа",
      "Тип памяти":"Память", "Форм-фактор":"Конструкция", "Слоты памяти":"Память",
      "Беспроводная сеть":"Подключения"
    },
    "Процессоры": {
      "Модель":"Основное", "Бренд":"Основное", "Ядра/потоки":"Производительность",
      "Частота":"Производительность", "Кэш":"Производительность", "Сокет":"Платформа",
      "Графика":"Графика", "Память":"Память"
    }
  };

  function groupForLabel(label, category) {
    const categoryGroups = CATEGORY_GROUPS[category];
    if (categoryGroups?.[label]) return categoryGroups[label];
    if (/экран|разрешение|диагональ|матриц|частот обнов/i.test(label)) return "Экран и мультимедиа";
    if (/памят|объем|объём|накоп|ssd|hdd|интерфейс/i.test(label)) return "Память и подключение";
    if (/процессор|график|ядр|поток|частот|кэш|сокет/i.test(label)) return "Производительность";
    return "Основные характеристики";
  }

  function specEntries(product) {
    const entries = new Map();
    const add = (label, value) => {
      const cleanValue = normalizeValue(value);
      if (!cleanValue || entries.has(label)) return;
      entries.set(label, cleanValue);
    };
    add("Бренд", product.brand);
    const identifiers = product.identifiers || {};
    if (identifiers.modelNumber) add("Модель", identifiers.modelNumber);
    [...(product.verifiedSpecs || []), ...(product.catalogFacts || [])].forEach((item) => {
      if (!item || !item.label) return;
      add(normalizeLabel(item.label), item.value);
    });
    return entries;
  }

  function compareRows(items, category) {
    const maps = items.map(specEntries);
    const priority = CATEGORY_PRIORITY[category] || ["Модель","Бренд"];
    const labels = [];
    priority.forEach((label) => {
      if (maps.some((map) => map.has(label)) && !labels.includes(label)) labels.push(label);
    });
    maps.forEach((map) => map.forEach((value, label) => {
      if (!labels.includes(label)) labels.push(label);
    }));
    return labels.map((label) => {
      const values = maps.map((map) => map.get(label) || "Не указано");
      const different = new Set(values.map(canonicalValue)).size > 1;
      return {label, values, different, group: groupForLabel(label, category)};
    });
  }

  function imageMarkup(product) {
    const image = imageOf(product);
    if (!image) return '<span class="aks-compare-product-placeholder" aria-hidden="true">▦</span>';
    return '<img src="' + escapeHtml(image) + '" alt="" loading="lazy" decoding="async">';
  }

  function productHeaderMarkup(product) {
    const details = liveDetails(product);
    return '<div class="aks-compare-product-head">' +
      '<a class="aks-compare-product-image" href="product.html?id=' + encodeURIComponent(product.id) + '" aria-label="Открыть карточку товара">' + imageMarkup(product) + '</a>' +
      '<a class="aks-compare-product-name" href="product.html?id=' + encodeURIComponent(product.id) + '">' + escapeHtml(product.name) + '</a>' +
      '<div class="aks-compare-product-price">' + escapeHtml(details.priceText || "Цена уточняется") + '</div>' +
      '<div class="aks-compare-product-stock">' + escapeHtml(details.availability || "Наличие уточняется") + '</div>' +
      '<div class="aks-compare-product-actions"><a href="product.html?id=' + encodeURIComponent(product.id) + '">Открыть карточку</a><button class="aks-compare-favorite" type="button" data-compare-favorite="' + escapeHtml(product.id) + '" aria-label="Добавить в избранное" title="Добавить в избранное">' + HEART_ICON + '</button><button class="aks-compare-remove" type="button" data-compare-remove="' + escapeHtml(product.id) + '" aria-label="Убрать из сравнения" title="Убрать из сравнения"></button></div>' +
      '</div>';
  }

  function syncFavoriteButtons() {
    const favorites = window.AKSFavorites;
    document.querySelectorAll("[data-compare-favorite]").forEach((button) => {
      const id = button.dataset.compareFavorite || "";
      const active = Boolean(favorites?.has?.(id));
      const label = active ? "Удалить из избранного" : "Добавить в избранное";
      button.classList.toggle("is-favorite", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
  }

  function renderEmpty(area) {
    area.innerHTML = '<section class="aks-compare-empty"><div class="aks-compare-empty-icon">' + EMPTY_ICON + '</div><h2>Сравнение пока пустое</h2><p>Добавьте от двух до четырёх товаров одной категории с помощью иконки сравнения на карточках каталога.</p><a href="index.html">Перейти в каталог</a></section>';
  }

  function renderSingle(area, product) {
    area.innerHTML = '<div class="aks-compare-single"><p class="aks-compare-status">Выбран один товар. Добавьте ещё один товар из категории «' + escapeHtml(categoryOf(product)) + '», чтобы открыть таблицу сравнения.</p><article class="aks-compare-single-product">' + productHeaderMarkup(product) + '</article></div>';
  }

  function renderTable(area, items, category) {
    const rows = compareRows(items, category);
    const onlyDiff = Boolean(document.getElementById("compareOnlyDiff")?.checked);
    const visibleRows = onlyDiff ? rows.filter((row) => row.different) : rows;
    const header = '<div class="aks-compare-cell aks-compare-header-cell aks-compare-label-cell">Характеристика</div>' + items.map((product) => '<div class="aks-compare-cell aks-compare-header-cell">' + productHeaderMarkup(product) + '</div>').join("");
    let lastGroup = "";
    const body = visibleRows.length ? visibleRows.map((row) => {
      const group = row.group !== lastGroup ? '<div class="aks-compare-group-row">' + escapeHtml(row.group) + '</div>' : '';
      lastGroup = row.group;
      return group + '<div class="aks-compare-row' + (row.different ? ' is-different' : '') + '"><div class="aks-compare-cell aks-compare-label-cell">' + escapeHtml(row.label) + '</div>' + row.values.map((value) => '<div class="aks-compare-cell"><div class="aks-compare-value' + (value === "Не указано" ? ' is-missing' : '') + '">' + escapeHtml(value) + '</div></div>').join("") + '</div>';
    }).join("") : '<div class="aks-compare-no-differences">Все показанные характеристики совпадают.</div>';
    area.innerHTML = '<div class="aks-compare-scroll"><div class="aks-compare-table" style="--compare-columns:' + items.length + '"><div class="aks-compare-row aks-compare-header-row">' + header + '</div>' + body + '</div></div><p class="aks-compare-diff-note">Различающиеся строки подсвечены. «Не указано» означает, что характеристика отсутствует в текущих данных каталога.</p>';
    syncFavoriteButtons();
  }

  function renderComparePage() {
    const area = document.getElementById("compareTableArea");
    if (!area) return;
    const items = selectedIds.map((id) => byId.get(id)).filter(Boolean);
    const countNode = document.getElementById("compareSelectedCount");
    const categoryNode = document.getElementById("compareCategory");
    const clearButton = document.getElementById("compareClearButton");
    const diffInput = document.getElementById("compareOnlyDiff");
    if (countNode) countNode.textContent = String(items.length);
    if (categoryNode) categoryNode.textContent = items.length ? "Категория: " + categoryOf(items[0]) : "Выберите товары в каталоге";
    if (clearButton) clearButton.disabled = items.length === 0;
    if (diffInput) diffInput.disabled = items.length < 2;
    if (!items.length) return renderEmpty(area);
    if (items.length === 1) return renderSingle(area, items[0]);
    renderTable(area, items, categoryOf(items[0]));
  }

  function bindComparePage() {
    const diffInput = document.getElementById("compareOnlyDiff");
    const clearButton = document.getElementById("compareClearButton");
    if (diffInput) diffInput.addEventListener("change", renderComparePage);
    if (clearButton) clearButton.addEventListener("click", clearSelection);
    document.getElementById("compareTableArea")?.addEventListener("click", (event) => {
      const favoriteButton = event.target.closest("[data-compare-favorite]");
      if (favoriteButton) {
        const id = favoriteButton.dataset.compareFavorite || "";
        if (window.AKSFavorites?.toggle) {
          window.AKSFavorites.toggle(id);
          syncFavoriteButtons();
        } else {
          showToast("Избранное ещё загружается. Попробуйте ещё раз.");
        }
        return;
      }
      const removeButton = event.target.closest("[data-compare-remove]");
      if (removeButton) toggleProduct(removeButton.dataset.compareRemove);
    });
    document.addEventListener("aks:favorites-change", syncFavoriteButtons);
  }

  function refreshAll() {
    enhanceCards();
    enhanceProductPage();
    refreshControls();
  }

  async function init() {
    ensureDock();
    products = await loadProducts();
    byId = new Map(products.filter((product) => product && product.id).map((product) => [product.id, product]));
    hydrateSelection();
    productsReady = true;
    refreshAll();
    if (isComparePage) {
      bindComparePage();
      renderComparePage();
      window.setTimeout(syncFavoriteButtons, 0);
    }
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    if (!productsReady) return;
    hydrateSelection();
    refreshAll();
    if (isComparePage) renderComparePage();
  });
  window.addEventListener("aks:compare-changed", () => {
    if (productsReady) {
      refreshAll();
      if (isComparePage) renderComparePage();
    }
  });

  window.AKSCompare = {
    toggle: toggleProduct,
    clear: clearSelection,
    open: openCompare,
    get selectedIds() { return selectedIds.slice(); },
    get category() { return selectedCategory; }
  };

  init();
})();
