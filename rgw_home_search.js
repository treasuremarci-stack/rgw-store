(() => {
  "use strict";

  const root = document.getElementById("siteSearch");
  if (!root) return;

  const input = document.getElementById("siteSearchInput");
  const clearButton = document.getElementById("siteSearchClear");
  const resultsBox = document.getElementById("siteSearchResults");
  const state = {products: [], loaded: false, activeIndex: -1};

  const normalize = value => String(value || "")
    .toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .replace(/["“”]/g, "")
    .replace(/\u00a0/g, " ")
    .replace(/[^a-zа-я0-9]+/gi, " ")
    .trim();
  const compact = value => normalize(value).replace(/\s+/g, "");

  function detailsFor(product) {
    return window.AKSCatalogData?.get(product) || {
      priceText: "",
      priceTjs: null,
      hasPrice: false,
      inStock: false,
      availability: "Нет в наличии"
    };
  }

  function productImage(product) {
    return product.image || (Array.isArray(product.images) ? product.images.find(Boolean) : "");
  }

  function hideResults() {
    resultsBox.hidden = true;
    input.setAttribute("aria-expanded", "false");
    state.activeIndex = -1;
  }

  function showResults() {
    resultsBox.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  function makeResult(product, index) {
    const details = detailsFor(product);
    const resultRow = document.createElement("div");
    resultRow.className = "site-search-result-row";
    const link = document.createElement("a");
    link.className = "site-search-result";
    if (!details.hasPrice) link.classList.add("without-price");
    link.href = "product.html?id=" + encodeURIComponent(product.id);
    link.setAttribute("role", "option");
    link.dataset.resultIndex = String(index);
    link.setAttribute("aria-label", product.name);

    const media = document.createElement("span");
    media.className = "site-search-result-media";
    const imagePath = productImage(product);
    if (imagePath) {
      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        media.replaceChildren(document.createTextNode(product.placeholder || "🛒"));
        media.classList.add("site-search-result-placeholder");
      }, {once: true});
      media.append(image);
    } else {
      media.textContent = product.placeholder || "🛒";
      media.classList.add("site-search-result-placeholder");
    }

    const copy = document.createElement("span");
    copy.className = "site-search-result-copy";
    const name = document.createElement("strong");
    name.className = "site-search-result-name";
    name.textContent = product.name || product.id;
    const category = document.createElement("span");
    category.className = "site-search-result-category";
    category.textContent = product.category || "Каталог АКС";
    const stock = document.createElement("span");
    stock.className = "site-search-result-stock";
    stock.textContent = details.availability;
    window.AKSCatalogData?.applyStockNode(stock, details);
    copy.append(name, category, stock);

    const price = document.createElement("span");
    price.className = "site-search-result-price";
    price.textContent = details.priceText;
    window.AKSCatalogData?.applyPriceNode(price, details);

    link.append(media, copy);
    if (details.hasPrice) link.append(price);

    const favorite = document.createElement("button");
    favorite.className = "aks-favorite-toggle aks-search-favorite";
    favorite.type = "button";
    favorite.dataset.productId = product.id;
    favorite.setAttribute("aria-label", "Добавить в избранное");
    favorite.title = "Добавить в избранное";
    resultRow.append(link, favorite);
    return resultRow;
  }

  function updateActiveResult() {
    const options = [...resultsBox.querySelectorAll(".site-search-result")];
    options.forEach((option, index) => {
      const active = index === state.activeIndex;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-selected", String(active));
    });
    const active = options[state.activeIndex];
    if (active) active.scrollIntoView({block: "nearest"});
  }

  function render() {
    const query = normalize(input.value);
    const compactQuery = compact(input.value);
    clearButton.hidden = !input.value;
    if (!query) {
      hideResults();
      resultsBox.replaceChildren();
      return;
    }
    if (!state.loaded) {
      resultsBox.replaceChildren();
      const loading = document.createElement("div");
      loading.className = "site-search-message";
      loading.textContent = "Загрузка каталога…";
      resultsBox.append(loading);
      showResults();
      return;
    }

    const matches = state.products.filter(product => {
      const productName = normalize(product.name);
      return productName.includes(query) || compact(product.name).includes(compactQuery);
    });
    resultsBox.replaceChildren();
    state.activeIndex = -1;
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "site-search-message";
      empty.textContent = "Товары не найдены";
      resultsBox.append(empty);
    } else {
      const count = document.createElement("div");
      count.className = "site-search-count";
      count.textContent = "Найдено товаров: " + matches.length;
      resultsBox.append(count);
      matches.forEach((product, index) => resultsBox.append(makeResult(product, index)));
    }
    showResults();
  }

  const catalogReady = window.AKSCatalogDataReady || window.AKSCatalogData?.ready || Promise.resolve();
  const loadCatalog = Promise.resolve(catalogReady)
    .then(async () => {
      if (Array.isArray(window.AKSCatalogData?.products) && window.AKSCatalogData.products.length) {
        state.products = window.AKSCatalogData.products;
      } else {
        const response = await fetch("products.json", {cache: "no-store"});
        if (!response.ok) throw new Error("products.json: " + response.status);
        state.products = await response.json();
      }
      state.loaded = true;
      render();
    })
    .catch(error => {
      console.warn("Не удалось загрузить каталог для поиска", error);
      state.loaded = true;
      state.products = [];
      render();
    });

  input.addEventListener("input", render);
  input.addEventListener("focus", () => { if (input.value) render(); });
  clearButton.addEventListener("click", () => {
    input.value = "";
    render();
    input.focus();
  });
  input.addEventListener("keydown", event => {
    const options = [...resultsBox.querySelectorAll(".site-search-result")];
    if (event.key === "Escape") {
      hideResults();
      return;
    }
    if (!options.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      state.activeIndex = (state.activeIndex + 1) % options.length;
      updateActiveResult();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.activeIndex = (state.activeIndex - 1 + options.length) % options.length;
      updateActiveResult();
    } else if (event.key === "Enter" && state.activeIndex >= 0) {
      event.preventDefault();
      options[state.activeIndex].click();
    }
  });
  document.addEventListener("click", event => {
    if (!root.contains(event.target)) hideResults();
  });
  loadCatalog.catch(() => {});
})();
