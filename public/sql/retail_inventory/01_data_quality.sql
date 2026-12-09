SELECT
  (SELECT COUNT(*) FROM retail_inventory) AS row_count,
  (SELECT COUNT(*) FROM (
     SELECT "Date", "Store ID", "Product ID"
     FROM retail_inventory
     GROUP BY "Date", "Store ID", "Product ID"
     HAVING COUNT(*) > 1
  )) AS duplicate_keys,
  (SELECT COUNT(*) FROM (
     SELECT DISTINCT "Date" FROM retail_inventory
  )) AS date_count,
  (SELECT SUM(CASE WHEN "Inventory Level" = 0 THEN 1 ELSE 0 END) FROM retail_inventory) AS zero_inventory_rows,
  (SELECT SUM(CASE WHEN "Units Sold" > "Inventory Level" THEN 1 ELSE 0 END) FROM retail_inventory) AS sold_above_inventory_rows,
  (SELECT SUM(CASE WHEN "Units Sold" = 0 THEN 1 ELSE 0 END) FROM retail_inventory) AS zero_sales_rows,
  (SELECT SUM(CASE WHEN "Demand Forecast" < 0 THEN 1 ELSE 0 END) FROM retail_inventory) AS negative_forecast_rows,
  (SELECT ROUND(MIN("Inventory Level"), 2) FROM retail_inventory) AS min_inventory,
  (SELECT ROUND(MAX("Inventory Level"), 2) FROM retail_inventory) AS max_inventory,
  (SELECT ROUND(MIN("Units Sold"), 2) FROM retail_inventory) AS min_units_sold,
  (SELECT ROUND(MAX("Units Sold"), 2) FROM retail_inventory) AS max_units_sold;
