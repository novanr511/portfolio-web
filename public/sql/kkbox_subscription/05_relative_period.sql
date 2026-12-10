SELECT
  CAST((event_time - 1) / 30 AS INTEGER) + 1 AS relative_month,
  COUNT(*) AS rows,
  COUNT(DISTINCT msno) AS users,
  ROUND(AVG(churn), 4) AS churn_rate,
  ROUND(SUM(paid), 2) AS paid
FROM subscription_events
GROUP BY 1
ORDER BY 1;
