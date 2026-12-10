#!/usr/bin/env python3
"""Build the KKBox subscription churn case study.

Reads the public KKBox-derived subscription table, reverses the pre-applied
log transforms, loads the clean rows into SQLite, runs the SQL files in
public/sql/kkbox_subscription, fits a user-level logistic check, and writes
the metrics JSON, the aggregate workbook and two figures.

Raw rows are not redistributed. The script downloads the source table from
its public mirror when it is not already cached.
"""

from __future__ import annotations

import json
import os
import sqlite3
import urllib.request
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.styles import Font, PatternFill
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parent.parent
SQL_DIR = ROOT / "public" / "sql" / "kkbox_subscription"
OUT_JSON = ROOT / "scripts" / "kkbox-subscription-metrics.json"
OUT_XLSX = ROOT / "public" / "downloads" / "kkbox-subscription-workbook.xlsx"
IMG_DIR = ROOT / "public" / "images" / "portfolio"
CACHE = Path(os.environ.get("KKBOX_PARQUET", Path.home() / ".cache" / "kkbox" / "train.parquet"))
MIRROR = "https://huggingface.co/datasets/pytorch-survival/kkbox/resolve/main/data/train-00000-of-00001-287f19195868c68a.parquet"
KAGGLE = "https://www.kaggle.com/c/kkbox-churn-prediction-challenge"
SOURCE_NOTE = "KKBox WSDM 2018 churn challenge data, mirrored on Hugging Face as pytorch-survival/kkbox"

INK = "#1b2a42"
ACCENT = "#264a80"
SAGE = "#5c6b82"
GRID = "#d7dfe9"
XLSX_ACCENT = "FF264A80"


def load_source() -> pd.DataFrame:
    if not CACHE.exists():
        CACHE.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(MIRROR, CACHE)
    raw = pd.read_parquet(CACHE)
    df = pd.DataFrame({
        "msno": raw["msno"],
        "event_time": raw["event_time"].astype(int),
        "plan_days": np.exp(raw["log_payment_plan_days"]).round().astype(int),
        "list_price": np.exp(raw["log_plan_list_price"]).round(2),
        "paid": np.exp(raw["log_actual_amount_paid"]).round(2),
        "tenure_days": np.exp(raw["log_days_since_reg_init"]).round().astype(int),
        "is_auto_renew": raw["is_auto_renew"].astype(int),
        "is_cancel": raw["is_cancel"].astype(int),
        "churn": raw["event_indicator"].astype(int),
        "prev_churns": raw["n_prev_churns"].astype(int),
        "gender": raw["gender"].where(raw["gender"].isin(["male", "female"]), "unknown"),
        "city_known": raw["city"].notna().astype(int),
        "registered_via": raw["registered_via"].fillna(0).astype(int),
        "age_at_start": raw["age_at_start"].astype(int),
        "strange_age": raw["strange_age"].astype(int),
    })
    df["plan_bucket"] = pd.cut(
        df["plan_days"], [0, 10, 35, 100, 200, 10_000],
        labels=["1-10 days", "11-35 days", "36-100 days", "101-200 days", "201+ days"],
    )
    df["tenure_bucket"] = pd.cut(
        df["tenure_days"], [0, 30, 90, 180, 365, 730, 100_000],
        labels=["0-30 days", "31-90 days", "91-180 days", "181-365 days", "366-730 days", "731+ days"],
    )
    return df


def run_sql(df: pd.DataFrame) -> dict:
    conn = sqlite3.connect(":memory:")
    cols = ["msno", "event_time", "plan_days", "list_price", "paid", "tenure_days",
            "is_auto_renew", "is_cancel", "churn", "prev_churns", "gender",
            "city_known", "registered_via", "age_at_start", "strange_age"]
    df[cols].to_sql("subscription_events", conn, index=False)
    out = {}
    for path in sorted(SQL_DIR.glob("*.sql")):
        cur = conn.execute(path.read_text())
        names = [d[0] for d in cur.description]
        out[path.stem] = [dict(zip(names, row)) for row in cur.fetchall()]
    conn.close()
    return out


def fit_user_model(df: pd.DataFrame) -> dict:
    ordered = df.sort_values(["msno", "event_time"])
    cancel_any = ordered.groupby("msno")["is_cancel"].max()
    last = ordered.groupby("msno").tail(1).set_index("msno")
    users = pd.DataFrame({
        "churn": last["churn"],
        "auto_renew": last["is_auto_renew"],
        "plan_days": last["plan_days"],
        "tenure_days": last["tenure_days"],
        "prev_churns": last["prev_churns"],
        "cancel_any": cancel_any,
        "gender_known": (last["gender"] != "unknown").astype(int),
        "city_known": last["city_known"],
    })
    features = ["auto_renew", "plan_days", "tenure_days", "prev_churns", "cancel_any", "gender_known", "city_known"]
    X = users[features].to_numpy(dtype=float)
    y = users["churn"].to_numpy()
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42, stratify=y)
    scaler = StandardScaler().fit(X_train)
    model = LogisticRegression(max_iter=2000).fit(scaler.transform(X_train), y_train)
    proba = model.predict_proba(scaler.transform(X_test))[:, 1]
    auc = roc_auc_score(y_test, proba)
    keep = [i for i, f in enumerate(features) if f != "prev_churns"]
    model2 = LogisticRegression(max_iter=2000).fit(scaler.transform(X_train)[:, keep], y_train)
    auc2 = roc_auc_score(y_test, model2.predict_proba(scaler.transform(X_test)[:, keep])[:, 1])
    odds = np.exp(model.coef_[0])
    rows = [
        {"feature": f, "odds_ratio": round(float(o), 3), "direction": "higher churn" if o > 1 else "lower churn"}
        for f, o in zip(features, odds)
    ]
    rows.sort(key=lambda r: abs(np.log(r["odds_ratio"])), reverse=True)
    return {
        "user_rows": int(len(users)),
        "train_rows": int(len(X_train)),
        "test_rows": int(len(X_test)),
        "auc": round(float(auc), 3),
        "auc_without_prev_churns": round(float(auc2), 3),
        "odds_rows": rows,
    }


def make_workbook(sql: dict, metrics: dict) -> None:
    wb = Workbook()
    readme = wb.active
    readme.title = "README"
    readme["A1"] = "KKBox subscription churn workbook"
    readme["A1"].font = Font(bold=True, size=16, color=XLSX_ACCENT)
    notes = [
        "Source: " + KAGGLE,
        "Mirror used for the build: " + MIRROR,
        "Rows: " + f"{metrics['row_count']:,}" + " subscription events, " + f"{metrics['user_count']:,}" + " users.",
        "Event time is a relative day index from the source, not a calendar date.",
        "Churn is the source label event_indicator. It is constant within a user.",
        "Paid and list price are recovered from log fields with exp, then rounded.",
        "This workbook holds aggregates only. Raw rows are not redistributed.",
        "Formulas are live. Open in Excel or Google Sheets to recalculate.",
    ]
    for i, note in enumerate(notes, start=3):
        readme.cell(i, 1, note)
    readme.column_dimensions["A"].width = 120

    seg = wb.create_sheet("Segment Churn")
    seg.append(["Dimension", "Segment", "Rows", "Users", "Churned", "Churn rate", "Renewal rate", "Index vs overall"])
    for i, row in enumerate(sql["03_churn_by_segment"], start=2):
        seg.cell(i, 1, row["dimension"])
        seg.cell(i, 2, row["segment"])
        seg.cell(i, 3, row["rows"])
        seg.cell(i, 4, row["users"])
        seg.cell(i, 5, row["churned"])
        seg.cell(i, 6, f"=E{i}/C{i}")
        seg.cell(i, 7, f"=1-F{i}")
        seg.cell(i, 8, f"=F{i}/$Z$2")
    seg["Z1"] = "Overall row churn"
    seg["Z2"] = metrics["row_churn"]
    for cell in seg[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)
    for col in "FGH":
        for cell in seg[col][1:]:
            cell.number_format = "0.0%"
    chart = BarChart()
    chart.title = "Churn rate by auto-renew"
    chart.y_axis.title = "Churn rate"
    chart.add_data(Reference(seg, min_col=6, min_row=1, max_row=3), titles_from_data=True)
    chart.set_categories(Reference(seg, min_col=2, min_row=2, max_row=3))
    chart.height = 7
    chart.width = 12
    seg.add_chart(chart, "J2")

    rev = wb.create_sheet("Revenue by Plan")
    rev.append(["Plan bucket", "Rows", "Total paid", "Total list", "Average paid", "Discount row %", "Revenue share"])
    for i, row in enumerate(sql["04_revenue_by_plan"], start=2):
        rev.cell(i, 1, row["plan_bucket"])
        rev.cell(i, 2, row["rows"])
        rev.cell(i, 3, row["total_paid"])
        rev.cell(i, 4, row["total_list"])
        rev.cell(i, 5, f"=C{i}/B{i}")
        rev.cell(i, 6, row["discount_row_pct"] / 100)
        rev.cell(i, 7, f"=C{i}/SUM($C$2:$C$6)")
    for cell in rev[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)
    for col in "CEFG":
        for cell in rev[col][1:]:
            cell.number_format = "0.00%" if col in "FG" else "#,##0.00"

    period = wb.create_sheet("Relative Periods")
    period.append(["Relative month", "Rows", "Users", "Churn rate", "Paid"])
    for i, row in enumerate(sql["05_relative_period"], start=2):
        period.cell(i, 1, row["relative_month"])
        period.cell(i, 2, row["rows"])
        period.cell(i, 3, row["users"])
        period.cell(i, 4, row["churn_rate"])
        period.cell(i, 5, row["paid"])
    for cell in period[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)
    for cell in period["D"][1:]:
        cell.number_format = "0.0%"
    note_row = period.max_row + 2
    period.cell(note_row, 1, "Relative month is a 30 day bucket of the source event day index, not a calendar month.")
    period.cell(note_row + 1, 1, "The last months are censored by the end of the source window, so the churn rate there is not comparable.")

    dq = wb.create_sheet("Data Quality")
    dq.append(["Check", "Result"])
    for i, (check, value) in enumerate(metrics["quality_rows"], start=2):
        dq.cell(i, 1, check)
        dq.cell(i, 2, value)
    for cell in dq[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)
    dq.column_dimensions["A"].width = 60
    dq.column_dimensions["B"].width = 30

    model = wb.create_sheet("Model Check")
    model.append(["Feature (per 1 SD)", "Odds ratio", "Direction"])
    for i, row in enumerate(metrics["model"]["odds_rows"], start=2):
        model.cell(i, 1, row["feature"])
        model.cell(i, 2, row["odds_ratio"])
        model.cell(i, 3, row["direction"])
    model.append([])
    model.append(["Test AUC", metrics["model"]["auc"]])
    model.append(["Train rows", metrics["model"]["train_rows"]])
    model.append(["Test rows", metrics["model"]["test_rows"]])
    for cell in model[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)

    for sheet in wb.worksheets:
        sheet.sheet_view.showGridLines = False
    wb.save(OUT_XLSX)


def make_charts(df: pd.DataFrame, metrics: dict) -> None:
    pivot = df.pivot_table(index="plan_bucket", columns="is_auto_renew", values="churn", aggfunc="mean", observed=True)
    counts = df.pivot_table(index="plan_bucket", columns="is_auto_renew", values="churn", aggfunc="size", observed=True)
    buckets = list(pivot.index)
    x = np.arange(len(buckets))
    width = 0.38
    fig, ax = plt.subplots(figsize=(11, 5.2), dpi=150)
    for offset, value, label, colour in [(-width / 2, 0, "Auto-renew off", SAGE), (width / 2, 1, "Auto-renew on", ACCENT)]:
        series = [pivot.loc[b, value] if value in pivot.columns else np.nan for b in buckets]
        ax.bar(x + offset, series, width, label=label, color=colour)
        for xi, (rate, n) in enumerate(zip(series, [counts.loc[b, value] if value in counts.columns else 0 for b in buckets])):
            if np.isfinite(rate):
                ax.text(xi + offset, rate + 0.015, f"{rate:.0%}\nn={n:,}", ha="center", va="bottom", fontsize=7, color=INK)
    ax.set_xticks(x)
    ax.set_xticklabels(buckets, fontsize=9)
    ax.set_ylim(0, 1.12)
    ax.yaxis.set_major_formatter(matplotlib.ticker.PercentFormatter(1.0))
    ax.set_title("Churn rate by plan length, split by auto-renew", color=INK, loc="left", fontsize=13, weight="bold")
    ax.grid(axis="y", color=GRID, linewidth=0.6)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=SAGE, labelsize=9)
    ax.legend(frameon=False, fontsize=9)
    fig.tight_layout()
    fig.savefig(IMG_DIR / "kkbox-churn-renewal.png", facecolor="white")
    plt.close(fig)

    tenure = df.groupby("tenure_bucket", observed=True)["churn"].agg(["mean", "size"])
    fig, ax = plt.subplots(figsize=(10, 4.8), dpi=150)
    bars = ax.bar([str(i) for i in tenure.index], tenure["mean"], color=ACCENT, width=0.6)
    for bar, rate, n in zip(bars, tenure["mean"], tenure["size"]):
        ax.text(bar.get_x() + bar.get_width() / 2, rate + 0.015, f"{rate:.0%}\nn={n:,}", ha="center", va="bottom", fontsize=8, color=INK)
    ax.set_ylim(0, 1.05)
    ax.yaxis.set_major_formatter(matplotlib.ticker.PercentFormatter(1.0))
    ax.set_title("Churn rate by subscriber tenure at the event", color=INK, loc="left", fontsize=13, weight="bold")
    ax.grid(axis="y", color=GRID, linewidth=0.6)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=SAGE, labelsize=8)
    fig.tight_layout()
    fig.savefig(IMG_DIR / "kkbox-churn-tenure.png", facecolor="white")
    plt.close(fig)


def main() -> None:
    df = load_source()
    sql = run_sql(df)
    model = fit_user_model(df)

    dq = sql["01_data_quality"][0]
    grain = sql["02_user_grain"][0]
    segments = sql["03_churn_by_segment"]
    revenue = sql["04_revenue_by_plan"]
    periods = sql["05_relative_period"]

    def seg(dimension, name):
        return next(r for r in segments if r["dimension"] == dimension and r["segment"] == name)

    total_paid = float(df["paid"].sum())
    total_list = float(df["list_price"].sum())
    users = int(df["msno"].nunique())
    for row in revenue:
        row["paid_share_pct"] = round(float(row["total_paid"]) / total_paid * 100, 1)
        row["row_share_pct"] = round(int(row["rows"]) / int(dq["rows"]) * 100, 1)
    quality_rows = [
        ("Rows", f"{dq['rows']:,}"),
        ("Users", f"{dq['users']:,}"),
        ("Duplicate user and event day", f"{dq['duplicate_user_event']:,}"),
        ("Row weighted churn", f"{dq['row_weighted_churn']:.3f}"),
        ("User weighted churn", f"{dq['user_weighted_churn']:.3f}"),
        ("Rows paid above list price", f"{dq['paid_above_list']:,}"),
        ("Rows paid below list price", f"{dq['discounted_rows']:,}"),
        ("Paid range", f"{dq['min_paid']:,} to {dq['max_paid']:,}"),
        ("Plan days range", f"{dq['min_plan_days']:g} to {dq['max_plan_days']:g}"),
        ("Rows with gender unknown", f"{dq['gender_unknown_rows']:,}"),
        ("Rows with city unknown", f"{dq['city_unknown_rows']:,}"),
        ("Rows with age 0 or below", f"{dq['age_missing_rows']:,}"),
        ("Rows with age above 100", f"{dq['age_over_100_rows']:,}"),
        ("Event day range", f"{dq['min_event_day']} to {dq['max_event_day']}"),
        ("Users with more than one event", f"{grain['users_multiple_events']:,}"),
        ("Users whose label varies", f"{grain['users_label_varies']:,}"),
        ("Users whose plan varies", f"{grain['users_plan_varies']:,}"),
        ("Maximum events per user", f"{grain['max_events']}"),
    ]

    metrics = {
        "source_note": SOURCE_NOTE,
        "kaggle_url": KAGGLE,
        "mirror_url": MIRROR,
        "retrieved_at": "2026-12-09",
        "row_count": int(dq["rows"]),
        "user_count": users,
        "duplicate_user_event": int(dq["duplicate_user_event"]),
        "row_churn": float(dq["row_weighted_churn"]),
        "user_churn": float(dq["user_weighted_churn"]),
        "paid_above_list": int(dq["paid_above_list"]),
        "discounted_rows": int(dq["discounted_rows"]),
        "min_paid": float(dq["min_paid"]),
        "max_paid": float(dq["max_paid"]),
        "min_plan_days": float(dq["min_plan_days"]),
        "max_plan_days": float(dq["max_plan_days"]),
        "gender_unknown_rows": int(dq["gender_unknown_rows"]),
        "city_unknown_rows": int(dq["city_unknown_rows"]),
        "age_missing_rows": int(dq["age_missing_rows"]),
        "age_over_100_rows": int(dq["age_over_100_rows"]),
        "min_event_day": int(dq["min_event_day"]),
        "max_event_day": int(dq["max_event_day"]),
        "max_events": int(grain["max_events"]),
        "users_multiple_events": int(grain["users_multiple_events"]),
        "users_label_varies": int(grain["users_label_varies"]),
        "users_plan_varies": int(grain["users_plan_varies"]),
        "avg_events": float(grain["avg_events"]),
        "total_paid": round(total_paid, 2),
        "total_list": round(total_list, 2),
        "total_discount": round(total_list - total_paid, 2),
        "paid_per_user": round(total_paid / users, 2),
        "median_plan_days": float(df["plan_days"].median()),
        "share_31_day": round(float((df["plan_days"] == 31).mean()), 4),
        "auto_renew_on_churn": float(seg("Auto-renew", "On")["churn_rate"]),
        "auto_renew_off_churn": float(seg("Auto-renew", "Off")["churn_rate"]),
        "auto_renew_on_rows": int(seg("Auto-renew", "On")["rows"]),
        "auto_renew_off_rows": int(seg("Auto-renew", "Off")["rows"]),
        "short_plan_churn": float(seg("Plan length", "1-10 days")["churn_rate"]),
        "long_plan_churn": float(seg("Plan length", "201+ days")["churn_rate"]),
        "tenure_low_churn": float(seg("Tenure", "0-30 days")["churn_rate"]),
        "tenure_high_churn": float(seg("Tenure", "91-180 days")["churn_rate"]),
        "prev_zero_churn": float(seg("Previous churns", "0")["churn_rate"]),
        "prev_three_churn": float(seg("Previous churns", "3+")["churn_rate"]),
        "cancel_set_churn": float(seg("Cancel flag", "Set")["churn_rate"]),
        "cancel_unset_churn": float(seg("Cancel flag", "Not set")["churn_rate"]),
        "gender_unknown_churn": float(seg("Gender", "unknown")["churn_rate"]),
        "gender_male_churn": float(seg("Gender", "male")["churn_rate"]),
        "gender_female_churn": float(seg("Gender", "female")["churn_rate"]),
        "segment_table": segments,
        "revenue_table": revenue,
        "relative_periods": periods,
        "model": model,
        "quality_rows": quality_rows,
    }
    OUT_JSON.write_text(json.dumps(metrics, indent=2, ensure_ascii=False) + "\n")
    make_workbook(sql, metrics)
    make_charts(df, metrics)
    print(f"rows={metrics['row_count']} users={users} auc={model['auc']} workbook={OUT_XLSX.stat().st_size}")


if __name__ == "__main__":
    main()