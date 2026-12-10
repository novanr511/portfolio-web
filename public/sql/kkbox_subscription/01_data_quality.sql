SELECT
  (SELECT COUNT(*) FROM subscription_events) AS rows,
  (SELECT COUNT(DISTINCT msno) FROM subscription_events) AS users,
  (SELECT COUNT(*) FROM (
     SELECT msno, event_time FROM subscription_events
     GROUP BY msno, event_time HAVING COUNT(*) > 1
   )) AS duplicate_user_event,
  (SELECT ROUND(AVG(churn), 4) FROM subscription_events) AS row_weighted_churn,
  (SELECT ROUND(AVG(churn), 4) FROM (
     SELECT msno, AVG(churn) AS churn FROM subscription_events GROUP BY msno
   )) AS user_weighted_churn,
  (SELECT SUM(CASE WHEN paid > list_price + 0.01 THEN 1 ELSE 0 END) FROM subscription_events) AS paid_above_list,
  (SELECT SUM(CASE WHEN paid < list_price - 0.01 THEN 1 ELSE 0 END) FROM subscription_events) AS discounted_rows,
  (SELECT ROUND(MIN(paid), 2) FROM subscription_events) AS min_paid,
  (SELECT ROUND(MAX(paid), 2) FROM subscription_events) AS max_paid,
  (SELECT ROUND(MIN(plan_days), 1) FROM subscription_events) AS min_plan_days,
  (SELECT ROUND(MAX(plan_days), 1) FROM subscription_events) AS max_plan_days,
  (SELECT SUM(CASE WHEN gender = 'unknown' THEN 1 ELSE 0 END) FROM subscription_events) AS gender_unknown_rows,
  (SELECT SUM(CASE WHEN city_known = 0 THEN 1 ELSE 0 END) FROM subscription_events) AS city_unknown_rows,
  (SELECT SUM(CASE WHEN age_at_start <= 0 THEN 1 ELSE 0 END) FROM subscription_events) AS age_missing_rows,
  (SELECT SUM(CASE WHEN age_at_start > 100 THEN 1 ELSE 0 END) FROM subscription_events) AS age_over_100_rows,
  (SELECT MIN(event_time) FROM subscription_events) AS min_event_day,
  (SELECT MAX(event_time) FROM subscription_events) AS max_event_day;
