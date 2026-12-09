SELECT
  "Store ID" AS store,
  COUNT(*) AS rows,
  SUM("Units Sold") AS units_sold,
  ROUND(SUM("Price" * "Units Sold"), 2) AS gross_revenue,
  ROUND(AVG("Inventory Level"), 2) AS avg_inventory,
  SUM("Units Ordered") AS units_ordered,
  ROUND(SUM("Units Ordered") * 1.0 / SUM("Units Sold"), 4) AS order_to_sales
FROM retail_inventory
GROUP BY "Store ID"
ORDER BY "Store ID";
