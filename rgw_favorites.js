(() => {
  "use strict";

  if (window.AKSFavorites) return;

  const STORAGE_KEY = "aks.favorites.v1";
  const HEART_MARKUP = '<svg class="aks-heart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"></path></svg>';
  let memoryEntries = [];

  function getStorage() {
    try {
      return window.localStorage;
    } catch (error) {
      return null;
    }
  }

  const storage = getStorage();

  function normalizeEntries(rawEntries) {
    const source = Array.isArray(rawEntries) ? rawEntries : [];
    const seen = new Set();
    const fallbackTime = Date.now();
    return source.reduce((entries, item, index) => {
      const id = typeof item === "string"
        ? item.trim()
        : String(item?.id || "").trim();
      if (!id || seen.has(id)) return entries;
      seen.add(id);
      const addedAt = Number(item?.addedAt);
      entries.push({
        id,
        addedAt: Number.isFinite(addedAt) && addedAt > 0 ? addedAt : fallbackTime + index
      });
      return entries;
    }, []);
  }

  function readEntries() {
    if (!storage) return normalizeEntries(memoryEntries);
    try {
      const raw = storage.getItem(STORAGE_KEY);
      return normalizeEntries(raw ? JSON.parse(raw) : []);
    } catch (error) {
      return normalizeEntries(memoryEntries);
    }
  }

  function broadcastChange() {
    const entries = readEntries();
    document.dispatchEvent(new CustomEvent("aks:favorites-change", {
      detail: {entries}
    }));
  }

  function saveEntries(entries) {
    const normalized = normalizeEntries(entries);
    memoryEntries = normalized;
    if (storage) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      } catch (error) {
        // Private browsing or a full storage quota should not break the page.
      }
    }
    broadcastChange();
    return normalized;
  }

  function productIdFromHref(href) {
    if (!href) return "";
    try {
      return new URL(href, window.location.href).searchParams.get("id") || "";
    } catch (error) {
      return "";
    }
  }

  function productIdFromNode(node) {
    if (!node) return "";
    if (node.dataset?.productId) return node.dataset.productId;
    if (node.matches?.("a[href]")) return productIdFromHref(node.getAttribute("href"));
    const link = node.querySelector?.('a[href*="product.html?id="]');
    return productIdFromHref(link?.getAttribute("href"));
  }

  function isFavorite(id) {
    return Boolean(id) && readEntries().some(entry => entry.id === id);
  }

  function ensureHeart(button) {
    if (!button.querySelector(".aks-heart-icon")) button.insertAdjacentHTML("afterbegin", HEART_MARKUP);
  }

  function updateFavoriteButton(button) {
    const id = button.dataset.productId || "";
    if (!id) return;
    ensureHeart(button);
    const active = isFavorite(id);
    const label = active ? "Удалить из избранного" : "Добавить в избранное";
    button.classList.toggle("is-favorite", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.dataset.tooltip = label;
  }

  function updateHeader() {
    const header = document.getElementById("aksFavoritesLink");
    if (!header) return;
    const countNode = header.querySelector(".aks-favorites-count");
    const count = readEntries().length;
    if (countNode) {
      countNode.textContent = String(count);
      countNode.hidden = count === 0;
    }
    header.setAttribute("aria-label", count ? "Избранное: " + count : "Избранное");
    header.dataset.tooltip = count ? "Избранное: " + count : "Избранное";
  }

  function ensureHeader() {
    const headerInner = document.querySelector(".header-inner");
    if (!headerInner) return;
    let link = document.getElementById("aksFavoritesLink");
    if (!link) {
      link = document.createElement("a");
      link.id = "aksFavoritesLink";
      link.className = "aks-favorites-link";
      link.href = "favorites.html";
      link.innerHTML = '<span class="aks-favorites-icon" aria-hidden="true">' + HEART_MARKUP + '</span><span class="aks-favorites-label">Избранное</span><span class="aks-favorites-count" hidden>0</span>';
      const contact = [...headerInner.children].find(child => child.matches?.(".btn-dark"));
      if (contact) headerInner.insertBefore(link, contact);
      else headerInner.append(link);
    }
    updateHeader();
  }

  function ensureCardButtons(root = document) {
    const cards = [];
    if (root.matches?.(".product-card")) cards.push(root);
    root.querySelectorAll?.(".product-card").forEach(card => cards.push(card));
    cards.forEach(card => {
      const id = productIdFromNode(card);
      if (!id) return;
      card.classList.toggle("has-compare-control", Boolean(card.querySelector(".aks-compare-toggle")));
      let actions = card.querySelector(":scope > .aks-card-actions");
      if (!actions) {
        actions = document.createElement("div");
        actions.className = "aks-card-actions";
        card.append(actions);
      }
      let button = actions.querySelector(".aks-favorite-toggle");
      if (!button) {
        button = document.createElement("button");
        button.className = "aks-favorite-toggle aks-card-favorite";
        button.type = "button";
        actions.append(button);
      }
      button.dataset.productId = id;
      updateFavoriteButton(button);
    });
  }

  function ensureSearchButtons(root = document) {
    root.querySelectorAll?.(".aks-favorite-toggle[data-product-id]").forEach(updateFavoriteButton);
  }

  function ensureProductButton() {
    const button = document.getElementById("productFavoriteToggle");
    if (!button) return;
    const id = button.dataset.productId || new URLSearchParams(window.location.search).get("id") || "";
    if (!id) return;
    button.dataset.productId = id;
    updateFavoriteButton(button);
  }

  function updateUi() {
    ensureHeader();
    ensureCardButtons();
    ensureSearchButtons();
    ensureProductButton();
  }

  function toggle(id) {
    if (!id) return false;
    const entries = readEntries();
    if (entries.some(entry => entry.id === id)) {
      saveEntries(entries.filter(entry => entry.id !== id));
      return false;
    }
    saveEntries([...entries, {id, addedAt: Date.now()}]);
    return true;
  }

  const api = {
    storageKey: STORAGE_KEY,
    getEntries: () => readEntries(),
    getIds: () => readEntries().map(entry => entry.id),
    has: isFavorite,
    toggle,
    add(id) {
      if (!id || isFavorite(id)) return false;
      saveEntries([...readEntries(), {id, addedAt: Date.now()}]);
      return true;
    },
    remove(id) {
      if (!id) return false;
      const entries = readEntries();
      const next = entries.filter(entry => entry.id !== id);
      if (next.length === entries.length) return false;
      saveEntries(next);
      return true;
    },
    clear() {
      if (!readEntries().length) return false;
      saveEntries([]);
      return true;
    },
    heartMarkup: HEART_MARKUP
  };
  window.AKSFavorites = api;

  function getProductDetails(product) {
    return window.AKSCatalogData?.get(product) || {
      priceText: "",
      priceTjs: null,
      hasPrice: false,
      inStock: false,
      availability: "Нет в наличии"
    };
  }

  function getProductImage(product) {
    return product.image || (Array.isArray(product.images) ? product.images.find(Boolean) : "");
  }

  function getProductFacts(product) {
    const facts = [];
    const labels = new Set();
    [...(product.catalogFacts || []), ...(product.verifiedSpecs || [])].forEach(item => {
      if (!item?.label || !String(item.value || "").trim()) return;
      const label = String(item.label).trim();
      if (labels.has(label.toLowerCase())) return;
      labels.add(label.toLowerCase());
      facts.push(label + ": " + String(item.value).trim());
    });
    if (!facts.length && product.brand) facts.push("Бренд: " + product.brand);
    return facts.slice(0, 4);
  }

  function createFavoriteCard(item) {
    const product = item.product;
    const details = getProductDetails(product);
    const card = document.createElement("article");
    card.className = "product-card favorite-card";
    card.dataset.productId = product.id;

    const imageLink = document.createElement("a");
    imageLink.className = "product-image product-link";
    imageLink.href = "product.html?id=" + encodeURIComponent(product.id);
    imageLink.setAttribute("aria-label", "Открыть карточку " + product.name);
    const image = getProductImage(product);
    if (image) {
      const imageNode = document.createElement("img");
      imageNode.src = image;
      imageNode.alt = product.name || "";
      imageNode.loading = "lazy";
      imageNode.decoding = "async";
      imageNode.addEventListener("error", () => {
        imageNode.remove();
        imageLink.append(document.createTextNode(product.placeholder || "📦"));
        imageLink.classList.add("favorite-placeholder");
      }, {once: true});
      imageLink.append(imageNode);
    } else {
      imageLink.textContent = product.placeholder || "📦";
      imageLink.classList.add("favorite-placeholder");
    }
    card.append(imageLink);

    const body = document.createElement("div");
    body.className = "product-body";
    const title = document.createElement("h2");
    title.className = "product-title";
    const titleLink = document.createElement("a");
    titleLink.className = "product-title-link";
    titleLink.href = imageLink.href;
    titleLink.textContent = product.name || product.id;
    title.append(titleLink);
    body.append(title);

    const sku = document.createElement("div");
    sku.className = "product-id";
    sku.textContent = "SKU: " + (product.sku || "—");
    body.append(sku);

    const specs = document.createElement("div");
    specs.className = "specs";
    getProductFacts(product).forEach(fact => {
      const spec = document.createElement("span");
      spec.className = "spec";
      spec.textContent = fact;
      specs.append(spec);
    });
    body.append(specs);

    const foot = document.createElement("div");
    foot.className = "product-foot";
    const meta = document.createElement("div");
    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent = details.priceText;
    window.AKSCatalogData?.applyPriceNode(price, details);
    const stock = document.createElement("div");
    stock.className = "product-stock";
    stock.textContent = details.availability;
    window.AKSCatalogData?.applyStockNode(stock, details);
    meta.append(price, stock);
    const actions = document.createElement("div");
    actions.className = "favorite-card-actions";
    const remove = document.createElement("button");
    remove.className = "favorite-remove";
    remove.type = "button";
    remove.dataset.favoriteRemove = product.id;
    remove.textContent = "Удалить";
    remove.setAttribute("aria-label", "Удалить " + product.name + " из избранного");
    actions.append(remove);
    foot.append(meta, actions);
    body.append(foot);
    card.append(body);
    return card;
  }

  async function loadFavoritesProducts() {
    const ready = window.AKSCatalogDataReady || window.AKSCatalogData?.ready;
    if (ready) await Promise.resolve(ready).catch(() => {});
    if (Array.isArray(window.AKSCatalogData?.products) && window.AKSCatalogData.products.length) {
      return window.AKSCatalogData.products;
    }
    try {
      const response = await fetch("products.json", {cache: "no-store"});
      if (!response.ok) throw new Error("products.json: " + response.status);
      const products = await response.json();
      return Array.isArray(products) ? products : [];
    } catch (error) {
      return [];
    }
  }

  function initFavoritesPage() {
    const grid = document.getElementById("favoritesGrid");
    if (!grid) return;
    const empty = document.getElementById("favoritesEmpty");
    const toolbar = document.getElementById("favoritesToolbar");
    const summary = document.getElementById("favoritesSummary");
    const sort = document.getElementById("favoritesSort");
    const clearButton = document.getElementById("clearFavorites");
    let productsById = new Map();

    function render() {
      const entries = api.getEntries();
      const items = entries
        .map(entry => ({entry, product: productsById.get(entry.id)}))
        .filter(item => item.product);
      const mode = sort?.value || "date-desc";
      items.sort((a, b) => {
        if (mode === "date-asc" || mode === "date-desc") {
          const result = a.entry.addedAt - b.entry.addedAt;
          return mode === "date-asc" ? result : -result;
        }
        const first = getProductDetails(a.product).priceTjs;
        const second = getProductDetails(b.product).priceTjs;
        const firstMissing = !Number.isFinite(first);
        const secondMissing = !Number.isFinite(second);
        if (firstMissing !== secondMissing) return firstMissing ? 1 : -1;
        if (firstMissing && secondMissing) return 0;
        return mode === "price-asc" ? first - second : second - first;
      });

      grid.replaceChildren(...items.map(createFavoriteCard));
      const hasItems = items.length > 0;
      grid.hidden = !hasItems;
      if (empty) empty.hidden = hasItems;
      if (toolbar) toolbar.hidden = !hasItems;
      if (summary) summary.textContent = hasItems
        ? "Сохранено товаров: " + items.length
        : "Список избранного пока пуст";
      if (clearButton) clearButton.disabled = !hasItems;
      updateUi();
    }

    sort?.addEventListener("change", render);
    clearButton?.addEventListener("click", () => {
      if (!api.getEntries().length) return;
      if (window.confirm("Очистить всё избранное?")) api.clear();
    });
    document.addEventListener("aks:favorites-change", render);
    loadFavoritesProducts().then(products => {
      productsById = new Map(products.map(product => [product.id, product]));
      render();
    });
    render();
  }

  document.addEventListener("click", event => {
    const button = event.target.closest?.(".aks-favorite-toggle");
    if (button) {
      event.preventDefault();
      event.stopPropagation();
      toggle(button.dataset.productId || "");
      return;
    }
    const remove = event.target.closest?.("[data-favorite-remove]");
    if (remove) {
      event.preventDefault();
      event.stopPropagation();
      api.remove(remove.dataset.favoriteRemove || "");
    }
  });

  document.addEventListener("aks:favorites-change", updateUi);
  window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) broadcastChange();
  });

  const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => mutation.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return;
      ensureCardButtons(node);
      const parentCard = node.closest?.(".product-card");
      if (parentCard) ensureCardButtons(parentCard);
      ensureSearchButtons(node);
      ensureProductButton();
    }));
  });
  if (document.body) observer.observe(document.body, {childList: true, subtree: true});

  ensureHeader();
  ensureCardButtons();
  ensureSearchButtons();
  ensureProductButton();
  initFavoritesPage();
})();
