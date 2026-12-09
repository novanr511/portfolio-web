WITH bounds AS (
  SELECT MAX("Date") AS last_day FROM retail_inventory
),
window_rows AS (
  SELECT r."Store ID", r."Product ID", r."Units Sold"
  FROM retail_inventory r, bounds b
  WHERE r."Date" >= date(b.last_day, '-27 days')
),
velocity AS (
  SELECT "Store ID", "Product ID", SUM("Units Sold") AS units_28d
  FROM window_rows
  GROUP BY "Store ID", "Product ID"
),
latest AS (
  SELECT r."Store ID", r."Product ID", r."Inventory Level" AS inventory_latest
  FROM retail_inventory r, bounds b
  WHERE r."Date" = b.last_day
)
SELECT
  v."Store ID" AS store,
  v."Product ID" AS product,
  v.units_28d,
  l.inventory_latest,
  ROUND(l.inventory_latest / (v.units_28d / 28.0), 2) AS days_of_supply
FROM velocity v
JOIN latest l ON v."Store ID" = l."Store ID" AND v."Product ID" = l."Product ID"
ORDER BY days_of_supply ASC;
