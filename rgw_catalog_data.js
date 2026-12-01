(() => {
  "use strict";

  if (window.AKSCatalogData) return;

  // Publishable keys are intended for read-only browser clients. The service
  // role key is never used here. Prices and stock remain authoritative in
  // catalog_products and are updated by the 1C Edge Function.
  const SUPABASE_URL = "https://dlpkuifrymxejmhemykm.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_WFx_lajJ8BF3yDkGzYCyKg_eyM-t0IF";
  const REST_URL = SUPABASE_URL + "/rest/v1";
  const state = {
    products: [],
    byId: new Map(),
    liveById: new Map(),
    exchangeRate: null,
    errors: []
  };

  function numberOrNull(value) {
    if (value === null || value === undefined || String(value).trim() === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function roundMoney(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }

  function formatSomoni(value) {
    return new Intl.NumberFormat("ru-RU", {maximumFractionDigits: 2}).format(value) + " сомони";
  }

  async function fetchJson(url) {
    const response = await fetch(url, {
      cache: "no-store",
      credentials: "omit",
      headers: {apikey: SUPABASE_PUBLISHABLE_KEY}
    });
    if (!response.ok) throw new Error(url + ": " + response.status);
    return response.json();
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

  function availabilityFor(row) {
    if (!row) return "Наличие уточняется";
    const quantity = numberOrNull(row.stock_quantity);
    if (quantity !== null) return quantity > 0 ? "В наличии" : "Нет в наличии";
    if (row.in_stock === true) return "В наличии";
    if (row.in_stock === false) return "Нет в наличии";
    return "Наличие уточняется";
  }

  function detailsFor(productOrId) {
    const product = typeof productOrId === "string"
      ? state.byId.get(productOrId)
      : productOrId;
    const id = product?.id || String(productOrId || "");
    const row = state.liveById.get(id) || null;
    const directTjs = numberOrNull(row?.price_tjs);
    const usd = numberOrNull(row?.price_usd);
    let priceTjs = directTjs;
    let priceSource = directTjs === null ? "missing" : "price_tjs";

    // catalog_products.price_tjs is already converted by aks-1c-sync. Only
    // convert price_usd when price_tjs is absent, so a value is never doubled.
    if (priceTjs === null && usd !== null && state.exchangeRate !== null) {
      priceTjs = roundMoney(usd * state.exchangeRate);
      priceSource = "price_usd_converted";
    }

    return {
      product: product || null,
      live: row,
      priceTjs,
      priceText: priceTjs === null ? "Цена уточняется" : formatSomoni(priceTjs),
      priceSource,
      availability: availabilityFor(row),
      hasLiveRow: Boolean(row),
      updatedAt: row?.updated_at || null
    };
  }

  function updateText(node, value) {
    if (node && node.textContent !== value) node.textContent = value;
  }

  function applyCard(card) {
    const productId = productIdFromCard(card);
    if (!productId) return;
    const details = detailsFor(productId);
    const priceNode = card.querySelector(".product-price");
    const stockNode = card.querySelector(".product-stock");
    if (priceNode) updateText(priceNode, details.priceText);
    if (stockNode) updateText(stockNode, details.availability);
    if (card.dataset.price !== undefined) {
      card.dataset.price = details.priceTjs === null ? "" : String(details.priceTjs);
    }

    // Homepage hit cards historically had no price/status nodes. Add the
    // same live values without changing their existing card structure.
    const bottom = card.querySelector(".product-bottom");
    if (bottom && !priceNode && !stockNode) {
      let meta = bottom.querySelector(".live-product-meta");
      if (!meta) {
        meta = document.createElement("div");
        meta.className = "live-product-meta";
        meta.innerHTML = '<span class="live-product-price"></span><span class="live-product-stock"></span>';
        bottom.insertBefore(meta, bottom.firstChild);
      }
      updateText(meta.querySelector(".live-product-price"), details.priceText);
      updateText(meta.querySelector(".live-product-stock"), details.availability);
      meta.querySelector(".live-product-price")?.classList.toggle("is-pending", details.priceTjs === null);
    }
  }

  function applyToCards(root = document) {
    root.querySelectorAll(".product-card").forEach(applyCard);
    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect && sortSelect.value && sortSelect.value !== "default") {
      sortSelect.dispatchEvent(new Event("change", {bubbles: true}));
    }
  }

  async function load() {
    const productsResult = await fetch("products.json", {cache: "no-store"})
      .then(response => {
        if (!response.ok) throw new Error("products.json: " + response.status);
        return response.json();
      })
      .catch(error => {
        state.errors.push(error);
        return [];
      });
    state.products = Array.isArray(productsResult) ? productsResult : [];
    state.byId = new Map(state.products.map(product => [product.id, product]));

    const [liveResult, rateResult] = await Promise.all([
      fetchJson(REST_URL + "/catalog_storefront_products?select=id,price_tjs,price_usd,in_stock,stock_quantity,updated_at&limit=1000")
        .catch(error => { state.errors.push(error); return []; }),
      fetchJson(REST_URL + "/catalog_storefront_exchange_settings?select=id,usd_to_tjs&order=id.asc&limit=1")
        .catch(error => { state.errors.push(error); return []; })
    ]);

    const liveRows = Array.isArray(liveResult) ? liveResult : [];
    state.liveById = new Map(liveRows.filter(row => row && row.id).map(row => [row.id, row]));
    const rate = numberOrNull(Array.isArray(rateResult) ? rateResult[0]?.usd_to_tjs : null);
    state.exchangeRate = rate;

    applyToCards();
    document.dispatchEvent(new CustomEvent("aks:catalog-data-ready", {
      detail: {count: state.products.length, liveCount: state.liveById.size, exchangeRate: state.exchangeRate}
    }));
    return api;
  }

  const api = {
    get products() { return state.products; },
    get liveCount() { return state.liveById.size; },
    get exchangeRate() { return state.exchangeRate; },
    get errors() { return state.errors.slice(); },
    get(productOrId) { return detailsFor(productOrId); },
    getAll() { return state.products.map(product => detailsFor(product)); },
    formatSomoni,
    applyToCards,
    ready: null
  };

  window.AKSCatalogData = api;
  api.ready = load().catch(error => {
    state.errors.push(error);
    applyToCards();
    return api;
  });
  window.AKSCatalogDataReady = api.ready;
})();
