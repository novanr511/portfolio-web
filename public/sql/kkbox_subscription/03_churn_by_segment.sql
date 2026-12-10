WITH labelled AS (
  SELECT *,
    CASE
      WHEN plan_days <= 10 THEN '1-10 days'
      WHEN plan_days <= 35 THEN '11-35 days'
      WHEN plan_days <= 100 THEN '36-100 days'
      WHEN plan_days <= 200 THEN '101-200 days'
      ELSE '201+ days'
    END AS plan_bucket,
    CASE
      WHEN tenure_days <= 30 THEN '0-30 days'
      WHEN tenure_days <= 90 THEN '31-90 days'
      WHEN tenure_days <= 180 THEN '91-180 days'
      WHEN tenure_days <= 365 THEN '181-365 days'
      WHEN tenure_days <= 730 THEN '366-730 days'
      ELSE '731+ days'
    END AS tenure_bucket,
    CASE
      WHEN prev_churns = 0 THEN '0'
      WHEN prev_churns = 1 THEN '1'
      WHEN prev_churns = 2 THEN '2'
      ELSE '3+'
    END AS prev_churn_bucket
  FROM subscription_events
)
SELECT 'Auto-renew' AS dimension, CASE WHEN is_auto_renew = 1 THEN 'On' ELSE 'Off' END AS segment,
       COUNT(*) AS rows, COUNT(DISTINCT msno) AS users, SUM(churn) AS churned, ROUND(AVG(churn), 4) AS churn_rate
FROM labelled GROUP BY 2
UNION ALL
SELECT 'Plan length', plan_bucket, COUNT(*), COUNT(DISTINCT msno), SUM(churn), ROUND(AVG(churn), 4)
FROM labelled GROUP BY 2
UNION ALL
SELECT 'Tenure', tenure_bucket, COUNT(*), COUNT(DISTINCT msno), SUM(churn), ROUND(AVG(churn), 4)
FROM labelled GROUP BY 2
UNION ALL
SELECT 'Previous churns', prev_churn_bucket, COUNT(*), COUNT(DISTINCT msno), SUM(churn), ROUND(AVG(churn), 4)
FROM labelled GROUP BY 2
UNION ALL
SELECT 'Cancel flag', CASE WHEN is_cancel = 1 THEN 'Set' ELSE 'Not set' END, COUNT(*), COUNT(DISTINCT msno), SUM(churn), ROUND(AVG(churn), 4)
FROM labelled GROUP BY 2
UNION ALL
SELECT 'Gender', gender, COUNT(*), COUNT(DISTINCT msno), SUM(churn), ROUND(AVG(churn), 4)
FROM labelled GROUP BY 2;