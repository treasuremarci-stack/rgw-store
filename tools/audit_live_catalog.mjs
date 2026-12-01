#!/usr/bin/env node
import {readFile} from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] || ".");
const supabaseUrl = process.env.AKS_SUPABASE_URL || "https://dlpkuifrymxejmhemykm.supabase.co";
const publishableKey = process.env.AKS_SUPABASE_PUBLISHABLE_KEY;

if (!publishableKey) {
  console.error("Set AKS_SUPABASE_PUBLISHABLE_KEY to run the live catalog audit.");
  process.exit(2);
}

function normalized(value) {
  return String(value || "")
    .toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/gi, "")
    .trim();
}

function numberOrNull(value) {
  if (value === null || value === undefined || String(value).trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

async function getJson(url) {
  const response = await fetch(url, {cache: "no-store", headers: {apikey: publishableKey}});
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.json();
}

const products = JSON.parse(await readFile(path.join(root, "products.json"), "utf8"));
const priceCsv = await readFile(path.join(root, "price.csv"), "utf8");
const liveRows = await getJson(`${supabaseUrl}/rest/v1/catalog_storefront_products?select=id,price_tjs,price_usd,in_stock,stock_quantity,updated_at&limit=1000`);
const exchangeRows = await getJson(`${supabaseUrl}/rest/v1/catalog_storefront_exchange_settings?select=id,usd_to_tjs&order=id.asc&limit=1`);
const liveById = new Map(liveRows.map(row => [row.id, row]));
const productIds = new Set(products.map(product => product.id));
const productSkus = new Set(products.map(product => product.sku));
const priceNames = new Set(priceCsv.split(/\r?\n/).slice(1).map(line => normalized(line.split(";")[0])).filter(Boolean));
const numericPriceRows = priceCsv.split(/\r?\n/).slice(1).filter(line => {
  const value = String(line.split(";")[1] || "").replace(/\s/g, "").replace(",", ".");
  return value !== "" && Number.isFinite(Number(value));
});
const missingLiveIds = products.filter(product => !liveById.has(product.id)).map(product => product.id);
const categories = ["Ноутбуки", "Принтеры и МФУ", "Мониторы", "Видеокарты", "Клавиатуры", "Мыши", "Наушники"];
const categoryAudit = Object.fromEntries(categories.map(category => {
  const items = products.filter(product => (product.category === category) || (product.categoryName === category));
  return [category, {
    products: items.length,
    inStock: items.filter(product => liveById.get(product.id)?.in_stock === true).length,
    knownStock: items.filter(product => {
      const row = liveById.get(product.id);
      return row && (row.in_stock !== null || row.stock_quantity !== null);
    }).length,
    currentPrice: items.filter(product => {
      const row = liveById.get(product.id);
      return row && (row.price_tjs !== null || row.price_usd !== null);
    }).length
  }];
}));

const report = {
  products: {
    total: products.length,
    uniqueIds: productIds.size,
    uniqueSkus: productSkus.size,
    duplicateIds: products.length - productIds.size,
    duplicateSkus: products.length - productSkus.size
  },
  legacyPriceCsv: {
    numericRows: numericPriceRows.length,
    normalizedNameMatches: products.filter(product => priceNames.has(normalized(product.name))).length,
    usedForDisplay: false
  },
  live: {
    rows: liveRows.length,
    missingLiveIds: missingLiveIds.length,
    priceTjs: liveRows.filter(row => row.price_tjs !== null).length,
    priceUsd: liveRows.filter(row => row.price_usd !== null).length,
    noCurrentPrice: liveRows.filter(row => row.price_tjs === null && row.price_usd === null).length,
    stockQuantity: liveRows.filter(row => row.stock_quantity !== null).length,
    inStockTrue: liveRows.filter(row => row.in_stock === true).length,
    inStockFalse: liveRows.filter(row => row.in_stock === false).length,
    stockUnknown: liveRows.filter(row => row.in_stock === null && row.stock_quantity === null).length,
    exchangeRateUsdToTjs: numberOrNull(exchangeRows[0]?.usd_to_tjs)
  },
  queries: Object.fromEntries(["Lenovo", "ASUS", "RTX 5060", "Redmi", "zzzzzz-not-a-product"].map(query => [
    query,
    products.filter(product => normalized(product.name).includes(normalized(query))).length
  ])),
  categoryAudit,
  missingLiveIds: missingLiveIds.slice(0, 20)
};

console.log(JSON.stringify(report, null, 2));
if (report.products.duplicateIds || report.products.duplicateSkus || report.live.missingLiveIds) process.exitCode = 1;
