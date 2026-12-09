SELECT
  'region per store' AS check_name,
  "Store ID" AS entity,
  COUNT(DISTINCT "Region") AS distinct_values
FROM retail_inventory GROUP BY "Store ID"
UNION ALL
SELECT
  'category per product',
  "Product ID",
  COUNT(DISTINCT "Category")
FROM retail_inventory GROUP BY "Product ID"
UNION ALL
SELECT
  'season per calendar month',
  CAST(CAST(strftime('%m', "Date") AS INTEGER) AS TEXT),
  COUNT(DISTINCT "Seasonality")
FROM retail_inventory GROUP BY CAST(strftime('%m', "Date") AS INTEGER)
ORDER BY check_name, entity;
