WITH per_user AS (
  SELECT
    msno,
    COUNT(*) AS events,
    COUNT(DISTINCT churn) AS distinct_labels,
    COUNT(DISTINCT plan_days) AS distinct_plans
  FROM subscription_events
  GROUP BY msno
)
SELECT
  (SELECT COUNT(*) FROM per_user) AS users,
  (SELECT MAX(events) FROM per_user) AS max_events,
  (SELECT SUM(CASE WHEN events > 1 THEN 1 ELSE 0 END) FROM per_user) AS users_multiple_events,
  (SELECT SUM(CASE WHEN distinct_labels > 1 THEN 1 ELSE 0 END) FROM per_user) AS users_label_varies,
  (SELECT SUM(CASE WHEN distinct_plans > 1 THEN 1 ELSE 0 END) FROM per_user) AS users_plan_varies,
  (SELECT ROUND(AVG(events), 3) FROM per_user) AS avg_events;
