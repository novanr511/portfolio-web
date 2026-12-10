WITH labelled AS (
  SELECT *,
    CASE
      WHEN plan_days <= 10 THEN '1-10 days'
      WHEN plan_days <= 35 THEN '11-35 days'
      WHEN plan_days <= 100 THEN '36-100 days'
      WHEN plan_days <= 200 THEN '101-200 days'
      ELSE '201+ days'
    END AS plan_bucket
  FROM subscription_events
)
SELECT
  plan_bucket,
  COUNT(*) AS rows,
  ROUND(SUM(paid), 2) AS total_paid,
  ROUND(SUM(list_price), 2) AS total_list,
  ROUND(AVG(paid), 2) AS avg_paid,
  ROUND(SUM(CASE WHEN paid < list_price - 0.01 THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS discount_row_pct
FROM labelled
GROUP BY plan_bucket
ORDER BY plan_bucket;