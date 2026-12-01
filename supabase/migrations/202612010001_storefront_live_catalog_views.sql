-- Public storefront data access for all rows represented by products.json.
-- Only live price/stock fields are exposed; product specifications, SKU,
-- images, publication flags and admin fields remain behind the base RLS.
create or replace view public.catalog_storefront_products
with (security_barrier = true)
as
select id, price_tjs, price_usd, in_stock, stock_quantity, updated_at
from public.catalog_products;

grant select on public.catalog_storefront_products to anon, authenticated;

-- The exchange rate is non-sensitive storefront configuration. It is exposed
-- through a narrow read-only view so the client can convert price_usd only
-- when the authoritative price_tjs field has not arrived yet.
create or replace view public.catalog_storefront_exchange_settings
with (security_barrier = true)
as
select id, usd_to_tjs
from public.catalog_exchange_settings;

grant select on public.catalog_storefront_exchange_settings to anon, authenticated;
