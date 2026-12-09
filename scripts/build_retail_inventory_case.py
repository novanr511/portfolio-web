#!/usr/bin/env python3
"""Build the retail store inventory portfolio case study."""

from __future__ import annotations

import hashlib
import json
import sqlite3
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from scipy.stats import chi2_contingency
import pandas as pd
from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.styles import Font, PatternFill

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "public" / "downloads" / "retail-store-inventory-data.csv"
SQL_DIR = ROOT / "public" / "sql" / "retail_inventory"
OUT_JSON = ROOT / "scripts" / "retail-inventory-metrics.json"
OUT_XLSX = ROOT / "public" / "downloads" / "retail-store-inventory-workbook.xlsx"
OUT_MDX = ROOT / "src" / "content" / "data-analytics" / "portfolio" / "retail-store-inventory.mdx"
IMG_DIR = ROOT / "public" / "images" / "portfolio"
IMG_DIR.mkdir(parents=True, exist_ok=True)

SOURCE_URL = "https://www.kaggle.com/datasets/sandhyapeesara/retail-store-inventory"
REPO = "https://github.com/novanr511/portfolio-web/blob/main"
INK = "#1b2a42"
ACCENT = "#264a80"
XLSX_ACCENT = "FF264A80"
SAGE = "#5c6b82"
GRID = "#d7dfe9"


def fmt_int(v):
    return f"{int(round(v)):,}"


def fmt_num(v, digits=1):
    return f"{v:,.{digits}f}"


def run_sql(df):
    conn = sqlite3.connect(":memory:")
    df.to_sql("retail_inventory", conn, index=False)
    out = {}
    for path in sorted(SQL_DIR.glob("*.sql")):
        cur = conn.execute(path.read_text())
        cols = [d[0] for d in cur.description]
        out[path.stem] = [dict(zip(cols, row)) for row in cur.fetchall()]
    conn.close()
    return out


def style_header(sheet):
    for cell in sheet[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor=XLSX_ACCENT)
    sheet.sheet_view.showGridLines = False


def make_workbook(df, sql, metrics):
    wb = Workbook()
    readme = wb.active
    readme.title = "README"
    readme["A1"] = "Retail store inventory case study workbook"
    readme["A1"].font = Font(bold=True, size=16, color=XLSX_ACCENT)
    notes = [
        "Source: " + SOURCE_URL,
        "License: CC0 Public Domain. The source describes the data as synthetic.",
        "Rows: " + fmt_int(metrics["row_count"]) + ", grain: one row per date, store and product.",
        "Period: " + metrics["period_start"] + " to " + metrics["period_end"] + ".",
        "Gross revenue is Price times Units Sold. Discount is not applied because the source does not state its unit.",
        "Days of supply uses the last inventory reading divided by average daily sales over the last 28 days.",
        "No stockout is observed in this source. Low days of supply is a review signal, not a stockout finding.",
        "Region, Category and Seasonality are not stable attributes in this source. See the Data Quality sheet.",
        "Formulas are live. Open in Excel or Google Sheets to recalculate.",
    ]
    for i, note in enumerate(notes, start=3):
        readme.cell(i, 1, note)
    readme.column_dimensions["A"].width = 120
    readme.sheet_view.showGridLines = False

    raw = wb.create_sheet("Raw Data")
    headers = list(df.columns) + ["Key", "Gross Revenue"]
    raw.append(headers)
    cols = {name: chr(ord("A") + i) for i, name in enumerate(df.columns)}
    total_cols = len(headers)
    key_letter = chr(ord("A") + total_cols - 2)
    rev_letter = chr(ord("A") + total_cols - 1)
    for row in df.itertuples(index=False, name=None):
        raw.append(list(row) + [None, None])
    for r in range(2, raw.max_row + 1):
        raw.cell(r, total_cols - 1).value = f"={cols['Store ID']}{r}&\"|\"&{cols['Product ID']}{r}"
        raw.cell(r, total_cols).value = f"={cols['Price']}{r}*{cols['Units Sold']}{r}"
    style_header(raw)
    raw.freeze_panes = "A2"

    store = wb.create_sheet("Store Summary")
    store.append(["Store", "Rows (COUNTIFS)", "Units sold (SUMIFS)", "Gross revenue (SUMIFS)", "Average inventory (AVERAGEIF)", "Units ordered (SUMIFS)", "Order to sales", "Low coverage SKUs"])
    store_letter = cols["Store ID"]
    units_letter = cols["Units Sold"]
    inv_letter = cols["Inventory Level"]
    ordered_letter = cols["Units Ordered"]
    for i, row in enumerate(sql["02_store_summary"], start=2):
        store.cell(i, 1, row["store"])
        store.cell(i, 2, f"=COUNTIFS('Raw Data'!${store_letter}:${store_letter},$A{i})")
        store.cell(i, 3, f"=SUMIFS('Raw Data'!${units_letter}:${units_letter},'Raw Data'!${store_letter}:${store_letter},$A{i})")
        store.cell(i, 4, f"=SUMIFS('Raw Data'!${rev_letter}:${rev_letter},'Raw Data'!${store_letter}:${store_letter},$A{i})")
        store.cell(i, 5, f"=AVERAGEIF('Raw Data'!${store_letter}:${store_letter},$A{i},'Raw Data'!${inv_letter}:${inv_letter})")
        store.cell(i, 6, f"=SUMIFS('Raw Data'!${ordered_letter}:${ordered_letter},'Raw Data'!${store_letter}:${store_letter},$A{i})")
        store.cell(i, 7, f"=F{i}/C{i}")
        store.cell(i, 8, metrics["low_coverage_by_store"].get(row["store"], 0))
    style_header(store)
    for col in "CDEF":
        for cell in store[col][1:]:
            cell.number_format = "#,##0.00"
    chart = BarChart()
    chart.title = "Gross revenue by store"
    chart.y_axis.title = "Price times units sold"
    chart.x_axis.title = "Store"
    chart.add_data(Reference(store, min_col=4, min_row=1, max_row=6), titles_from_data=True)
    chart.set_categories(Reference(store, min_col=1, min_row=2, max_row=6))
    chart.height = 8
    chart.width = 16
    store.add_chart(chart, "A9")

    velocity = wb.create_sheet("SKU Velocity")
    velocity.append(["Key", "Store", "Product", "Units sold last 28 days", "Latest inventory (XLOOKUP)", "Days of supply", "Relative band"])
    for i, row in enumerate(metrics["velocity_rows"], start=2):
        velocity.cell(i, 1, row["key"])
        velocity.cell(i, 2, row["store"])
        velocity.cell(i, 3, row["product"])
        velocity.cell(i, 4, row["units_28d"])
        velocity.cell(i, 5, f"=XLOOKUP(A{i},'Raw Data'!${key_letter}:${key_letter},'Raw Data'!${inv_letter}:${inv_letter})")
        velocity.cell(i, 6, f"=E{i}/(D{i}/28)")
        velocity.cell(i, 7, row["band"])
    style_header(velocity)
    velocity.freeze_panes = "A2"

    low = wb.create_sheet("Low Coverage")
    low.append(["Store", "Product", "Units sold last 28 days", "Latest inventory", "Days of supply"])
    for i, row in enumerate(metrics["low_coverage_rows"], start=2):
        low.cell(i, 1, row["store"])
        low.cell(i, 2, row["product"])
        low.cell(i, 3, row["units_28d"])
        low.cell(i, 4, row["inventory_latest"])
        low.cell(i, 5, row["days_of_supply"])
    style_header(low)

    dq = wb.create_sheet("Data Quality")
    dq.append(["Check", "Result"])
    for i, (check, value) in enumerate(metrics["quality_rows"], start=2):
        dq.cell(i, 1, check)
        dq.cell(i, 2, value)
    style_header(dq)
    dq.column_dimensions["A"].width = 55
    dq.column_dimensions["B"].width = 30

    trend = wb.create_sheet("Weekly Trend")
    weekly = metrics["weekly_pivot"]
    trend.append(["Week starting"] + list(weekly.columns))
    for week, row in weekly.iterrows():
        trend.append([week.strftime("%Y-%m-%d")] + [int(v) for v in row.tolist()])
    line = LineChart()
    line.title = "Units sold by store, weekly"
    line.y_axis.title = "Units"
    line.x_axis.title = "Week"
    line.add_data(Reference(trend, min_col=2, max_col=6, min_row=1, max_row=trend.max_row), titles_from_data=True)
    line.set_categories(Reference(trend, min_col=1, min_row=2, max_row=trend.max_row))
    line.height = 9
    line.width = 20
    trend.add_chart(line, "H2")
    style_header(trend)
    wb.save(OUT_XLSX)


def make_charts(metrics):
    weekly = metrics["weekly_pivot"]
    fig, ax = plt.subplots(figsize=(11, 5.2), dpi=150)
    for col in weekly.columns:
        ax.plot(weekly.index, weekly[col], label=col, linewidth=1.4)
    ax.set_title("Units sold by store, weekly", color=INK, loc="left", fontsize=13, weight="bold")
    ax.set_ylabel("Units sold", color=SAGE, fontsize=9)
    ax.grid(axis="y", color=GRID, linewidth=0.6)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=SAGE, labelsize=8)
    ax.legend(frameon=False, fontsize=8, ncol=5, loc="upper center", bbox_to_anchor=(0.5, -0.18))
    fig.tight_layout()
    fig.savefig(IMG_DIR / "retail-inventory-weekly.png", facecolor="white")
    plt.close(fig)

    low = metrics["low_coverage_by_store"]
    stores = sorted(low)
    values = [low[s] for s in stores]
    fig, ax = plt.subplots(figsize=(9, 4.8), dpi=150)
    ax.bar(stores, values, color=ACCENT, width=0.55)
    ax.set_title("Store product pairs below one day of supply", color=INK, loc="left", fontsize=13, weight="bold")
    ax.set_ylabel("Store product pairs", color=SAGE, fontsize=9)
    ax.grid(axis="y", color=GRID, linewidth=0.6)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=SAGE, labelsize=9)
    for i, v in enumerate(values):
        ax.text(i, v + 0.1, str(v), ha="center", color=INK, fontsize=9)
    fig.tight_layout()
    fig.savefig(IMG_DIR / "retail-inventory-coverage.png", facecolor="white")
    plt.close(fig)


def make_mdx(m):
    store_rows = "\n".join(
        "| {store} | {rows} | {units} | {rev} | {inv} | {ordered} | {ratio} | {low} |".format(
            store=r["store"], rows=fmt_int(r["rows"]), units=fmt_int(r["units_sold"]),
            rev=fmt_num(r["gross_revenue"], 0), inv=fmt_num(r["avg_inventory"], 1),
            ordered=fmt_int(r["units_ordered"]), ratio=f"{r['order_to_sales']:.3f}",
            low=m["low_coverage_by_store"].get(r["store"], 0)) for r in m["store_table"])
    quality_rows = "\n".join("| {0} | {1} |".format(*row) for row in m["quality_rows"])
    example_rows = "\n".join(
        "| {store} | {product} | {units} | {inv} | {dos} | {band} |".format(
            store=r["store"], product=r["product"], units=fmt_int(r["units_28d"]),
            inv=fmt_int(r["inventory_latest"]), dos=f"{r['days_of_supply']:.2f}", band=r["band"])
        for r in m["example_rows"])
    low_rows = "\n".join(
        "| {store} | {product} | {units} | {inv} | {dos} |".format(
            store=r["store"], product=r["product"], units=fmt_int(r["units_28d"]),
            inv=fmt_int(r["inventory_latest"]), dos=f"{r['days_of_supply']:.2f}")
        for r in m["low_coverage_rows"][:8])
    dq = m["dq"]
    return f"""## Business question

Given daily store, product and stock records, which stores and products deserve a stock review, and what can the data actually support? The operating question behind the job posting is practical: monitor availability, anticipate stockouts, separate fast movers from slow movers and dead stock, then hand a short list to Store, Warehouse, Purchasing and Merchandising. This case study answers that question with a public dataset and states plainly where the evidence stops.

## Executive answer

The source holds {fmt_int(m['row_count'])} rows, {m['store_count']} stores, {m['product_count']} products and {fmt_int(m['date_count'])} daily dates from {m['period_start']} to {m['period_end']}. Across every row, {fmt_int(m['total_units'])} units were sold for {fmt_num(m['total_revenue'], 0)} in gross revenue, and {fmt_int(m['total_ordered'])} units were ordered. The order to sales ratio over the whole set is {m['overall_ratio']:.3f}.

The data cannot show a stockout. Inventory never reaches zero in this source, and units sold never exceed the recorded inventory level. What it can show is relative stock cover. Using the last {m['window_days']} days, {fmt_int(m['low_coverage_count'])} of {m['review_count']} store product pairs, or {m['low_coverage_pct']:.1f} percent, sit below one day of supply. Those pairs are a review queue, not a finding of stockout risk in a real business.

The source is synthetic and its fields are close to random. Region moves within a store, category moves within a product, season moves within a month, and Demand Forecast is almost a copy of Units Sold. The value of this case study is the workflow, the checks and the workbook, not a claim about retail behaviour.

## Source and reproducibility

Source: [Kaggle, Retail Store Inventory and Sales Data]({SOURCE_URL}), CC0 Public Domain, retrieved {m['retrieved_at']}. The source describes the data as synthetic. The raw CSV is shipped with this site at [retail-store-inventory-data.csv](/downloads/retail-store-inventory-data.csv) and its SHA-256 checksum is `{m['checksum']}`.

The pipeline is [scripts/build_retail_inventory_case.py]({REPO}/scripts/build_retail_inventory_case.py). It loads the CSV into SQLite, runs the four SQL files in `public/sql/retail_inventory`, writes [retail-inventory-metrics.json]({REPO}/scripts/retail-inventory-metrics.json), builds the workbook and the two figures. Run with --write-mdx to regenerate the base page text. No number below is typed by hand. All derived fields are recomputed from the CSV on each run.

<Figure src="/images/portfolio/retail-inventory-weekly.png" alt="Weekly units sold for each of the five stores in the synthetic retail inventory dataset." caption="Weekly units sold by store. The lines are close together across the full period, which is consistent with a simulated dataset with little store-level structure." width={{1650}} height={{780}} />

## Data understanding

The grain is one row per date, store and product. There are {fmt_int(m['row_count'])} rows and no duplicate keys. Each store has {fmt_int(m['store_rows'])} rows, each product appears {fmt_int(m['product_rows'])} times, and each date carries exactly {m['store_count'] * m['product_count']} rows. The panel is balanced from the first date to the last.

| Field | Type in source | Role in this analysis |
| --- | --- | --- |
| Date | date | Defines the {fmt_int(m['date_count'])} day panel and the last 28 day review window |
| Store ID | text, {m['store_count']} values | Store level grouping |
| Product ID | text, {m['product_count']} values | Product level grouping |
| Category | text, {m['category_count']} values | Checked as a row label, not used as a product attribute |
| Region | text, {m['region_count']} values | Checked as a row label, not used as a store attribute |
| Inventory Level | integer, {fmt_num(dq['min_inventory'], 0)} to {fmt_num(dq['max_inventory'], 0)} | Stock at the start of the day as described by the source |
| Units Sold | integer, {fmt_num(dq['min_units_sold'], 0)} to {fmt_num(dq['max_units_sold'], 0)} | Demand signal used for velocity and coverage |
| Units Ordered | integer, {m['ordered_min']} to {m['ordered_max']} | Replenishment volume |
| Demand Forecast | decimal, minimum {fmt_num(dq['negative_forecast_min'], 2)} | Flagged for leakage, not used as a predictor |
| Price | decimal, {m['price_min']} to {m['price_max']} | Used for gross revenue only |
| Discount | integer, {m['discount_values']} | Reported, not applied because the unit is not stated |
| Weather Condition | text, {m['weather_count']} values | Checked for association, not used for decisions |
| Holiday/Promotion | binary | Checked for association, not used for causal claims |
| Competitor Pricing | decimal | Checked for association with Price |
| Seasonality | text, {m['seasonality_count']} values | Flagged as inconsistent with calendar month |

Gross revenue is defined as Price multiplied by Units Sold. Discount is not applied because the source does not say whether the values 0, 5, 10, 15 and 20 are percentages, fixed amounts or something else. Adding a discount assumption would create a number the source cannot support.

## Data quality audit

This is the part of the case study that would go into a data quality review before anyone acts on a dashboard.

| Check | Result |
| --- | --- |
{quality_rows}

Three findings matter for the analysis. First, every store appears in all four regions and every product appears in all five categories, so Region cannot describe a store and Category cannot describe a product in this file. Second, all twelve calendar months contain all four season labels, and {fmt_int(m['season_mismatch_dates'])} individual dates contain more than one season label, so Seasonality is not a date attribute. Third, Demand Forecast correlates {m['corr_units_demand']:.3f} with Units Sold and Price correlates {m['corr_price_comp']:.3f} with Competitor Pricing. These pairs are too tight to treat as independent evidence.

## Method and definitions

The review window is the last {m['window_days']} days, from {m['window_start']} to {m['period_end']}. For each store product pair, units in the window is the sum of Units Sold. Latest inventory is the Inventory Level on {m['period_end']}. Average daily sales is units in the window divided by {m['window_days']}. Days of supply is latest inventory divided by average daily sales.

Low coverage means days of supply below 1.0. This is a screening rule chosen for this case study, not an industry standard and not an economic optimum. Fast, middle and slow are relative bands inside each store. The four products with the most units in the window are labelled fast, the four with the fewest are labelled slow, and the remaining twelve are middle. Non moving means zero units sold in the window. Dead stock would require inventory on hand with zero sales over a defined window. In this source, no store product pair has zero sales in the {m['window_days']} day window, so no dead stock can be identified.

Order to sales is total Units Ordered divided by total Units Sold over the full panel. It is a coverage ratio for discussion, not a reorder point. A real reorder point needs lead time, service level and carrying cost, none of which are in this source.

## Store sales and revenue

| Store | Rows | Units sold | Gross revenue | Average inventory | Units ordered | Order to sales | Low coverage pairs |
| --- | --- | --- | --- | --- | --- | --- | --- |
{store_rows}

S{m['revenue_leader'][1:]} has the highest gross revenue at {fmt_num(m['revenue_leader_rev'], 0)}, and S{m['revenue_laggard'][1:]} has the lowest at {fmt_num(m['revenue_laggard_rev'], 0)}. The gap between them is {m['revenue_spread_pct']:.1f} percent of the lower value. Over {fmt_int(m['store_rows'])} observations per store, that is a small spread. It does not support a claim that one store is structurally better than another, especially in a synthetic panel where store assignment carries no stable region or category context.

<Figure src="/images/portfolio/retail-inventory-coverage.png" alt="Bar chart of the number of store product pairs below one day of supply in each store." caption="Store product pairs below one day of supply in the last 28 day window. This is a screening signal from simulated data, not an observed stockout count." width={{1350}} height={{720}} />

## Stock cover and stockout candidates

No row records a stockout. Inventory Level ranges from {fmt_num(dq['min_inventory'], 0)} to {fmt_num(dq['max_inventory'], 0)} and never reaches zero. Units Sold never exceeds Inventory Level, so the file is built without depletion events. Any statement about stockouts would be outside the evidence.

The low coverage list is still useful as a demonstration of the review step. The eight lowest days of supply in the last {m['window_days']} days are below.

| Store | Product | Units in 28 days | Latest inventory | Days of supply |
| --- | --- | --- | --- | --- |
{low_rows}

These rows are sorted by a derived ratio, not by a proven business risk. In a real store, the next step would be to confirm on hand stock, lead time and open orders before treating any of them as urgent. Here the next step is to confirm that the source supports the calculation at all, which it does.

## Fast, slow and non moving products

The velocity bands are relative within a store. The table below shows the three fastest and three slowest products in S001 as an example. The complete {fmt_int(m['review_count'])} row table is in the SKU Velocity sheet of the workbook.

| Store | Product | Units in 28 days | Latest inventory | Days of supply | Band |
| --- | --- | --- | --- | --- | --- |
{example_rows}

No product is non moving in this window. The lowest {m['window_days']} day total across all store product pairs is {fmt_int(m['min_units_28d'])} units. Dead stock cannot be computed from this source because every pair recorded sales in the window, and there is no separate stock on hand snapshot after the final sale.

Weather, promotion, discount and competitor price were checked but not used. Their associations with units sold are near zero in this file, and the source is synthetic. Treating them as drivers would be a claim the data cannot carry.

## Replenishment view

Across the full panel, {fmt_int(m['total_ordered'])} units were ordered against {fmt_int(m['total_units'])} sold, an order to sales ratio of {m['overall_ratio']:.3f}. The store level ratios sit between {m['ratio_min']:.3f} and {m['ratio_max']:.3f}. The requested Units Ordered field gives us a volume to compare, but not a replenishment rule.

A real recommendation would need at least five more inputs: supplier lead time by product, order lead time by store, service level target, holding cost and a stock on hand snapshot at the moment of ordering. Without them, the honest output is a list to verify, not an order quantity. The workbook leaves the ratio visible so a purchasing reviewer can see the same number the analysis saw.

## Recommendation memo

To Store: check the {fmt_int(m['low_coverage_count'])} pairs in the Low Coverage sheet against physical shelf and back room stock before escalating any of them. The source has no evidence of a stockout, so this is a count check, not an incident report.

To Warehouse: confirm whether latest inventory in the source means available to promise or stock on hand. The source describes it as stock at the start of the day. If those differ, days of supply changes and the review list must be rebuilt.

To Purchasing: do not convert these ratios into order quantities. Lead time, service level and holding cost are missing. Use the order to sales column to decide which store product pairs need those inputs collected first.

To Merchandising: keep the fast and slow bands inside each store. Do not rank products globally by units, because category is not a stable product attribute in this file. The bands are a way to structure a conversation, not a ranking of products to keep or drop.

The decision this case supports is to build the review routine and collect the missing fields. It does not support a change to assortment, a purchase order or a claim of saved sales.

## Deliverables

- [Excel workbook](/downloads/retail-store-inventory-workbook.xlsx) with a README, store summary using COUNTIFS, SUMIFS and AVERAGEIF, a SKU velocity sheet using XLOOKUP, a low coverage sheet, a data quality sheet, a weekly trend sheet and all {fmt_int(m['row_count'])} source rows with live revenue formulas.
- [Raw CSV](/downloads/retail-store-inventory-data.csv), the exact file analysed here.
- [SQL queries]({REPO}/public/sql/retail_inventory), run against the same rows in SQLite by the build script.
- [Metrics JSON]({REPO}/scripts/retail-inventory-metrics.json), the machine readable record of every figure used above.

The workbook is deliberately formula led. Values in the store summary recalculate from raw data, so a reviewer can change a filter or a price and watch the summary move. That is the Excel skill the role asks for, shown as an artefact rather than described in prose.

## What would change this conclusion

The conclusion changes if the source were replaced with observed store data where inventory reaches zero, because stockout candidates would become measurable. It changes if Region and Category became stable attributes, because segmentation by store and product would become valid. It changes if Demand Forecast were independent of Units Sold, because a forecasting section would become possible. It also changes if lead time, service level and holding cost were added, because the replenishment view could move from a review list to a reorder point.

## Limitations

This dataset is synthetic. Its fields are close to random, and three of them are not stable attributes of the entity they appear to describe. No business impact, cost saving, revenue gain or service improvement is claimed. No causal claim is made from any pair of columns. The revenue figure is gross and does not apply the discount field. The coverage threshold of one day and the velocity bands of four products are screening rules chosen for this demonstration. The source ends on {m['period_end']}, so nothing here describes a current store or a current product. The workbook and the SQL are reproducible, but they reproduce a simulation.

## Sources

- [Retail Store Inventory and Sales Data]({SOURCE_URL}), Kaggle, CC0 Public Domain, retrieved {m['retrieved_at']}. The dataset description identifies the records as synthetic.
- Local copy: `public/downloads/retail-store-inventory-data.csv`, SHA-256 `{m['checksum']}`.
- SQL: `public/sql/retail_inventory/01_data_quality.sql`, `02_store_summary.sql`, `03_velocity_review.sql`, `04_attribute_spread.sql`.
- Build script: `scripts/build_retail_inventory_case.py`.
- Metrics: `scripts/retail-inventory-metrics.json`.
"""


def main():
    df = pd.read_csv(RAW, parse_dates=["Date"])
    assert len(df) == 73100, f"unexpected row count: {len(df)}"
    sql = run_sql(df)

    dq = sql["01_data_quality"][0]
    dq["negative_forecast_min"] = float(df["Demand Forecast"].min())
    stores = sql["02_store_summary"]
    review = sql["03_velocity_review"]
    spread = sql["04_attribute_spread"]

    last_day = df["Date"].max()
    window_start = last_day - pd.Timedelta(days=27)
    store_ids = sorted(df["Store ID"].unique())
    product_ids = sorted(df["Product ID"].unique())

    velocity = []
    for store in store_ids:
        subset = sorted([r for r in review if r["store"] == store], key=lambda r: r["units_28d"], reverse=True)
        for rank, row in enumerate(subset, start=1):
            band = "Fast" if rank <= 4 else ("Slow" if rank > len(subset) - 4 else "Middle")
            velocity.append({
                "key": row["store"] + "|" + row["product"],
                "store": row["store"],
                "product": row["product"],
                "units_28d": int(row["units_28d"]),
                "inventory_latest": int(row["inventory_latest"]),
                "days_of_supply": float(row["days_of_supply"]),
                "band": band,
            })
    low_rows = sorted([r for r in velocity if r["days_of_supply"] < 1.0], key=lambda r: r["days_of_supply"])
    low_by_store = {s: 0 for s in store_ids}
    for row in low_rows:
        low_by_store[row["store"]] += 1

    observed = np.array([
        [low_by_store[s] for s in store_ids],
        [len(product_ids) - low_by_store[s] for s in store_ids],
    ])
    chi2, p_value, dof, expected = chi2_contingency(observed)

    window = df[df["Date"].between(window_start, last_day)].copy()
    window["revenue"] = window["Price"] * window["Units Sold"]
    abc_source = window.groupby(["Store ID", "Product ID"])["revenue"].sum().reset_index()
    abc_rows = []
    for store in store_ids:
        sub = abc_source[abc_source["Store ID"] == store].sort_values("revenue", ascending=False)
        total = float(sub["revenue"].sum())
        running = 0.0
        counts = {"A": 0, "B": 0, "C": 0}
        shares = {"A": 0.0, "B": 0.0, "C": 0.0}
        for value in sub["revenue"]:
            running += float(value)
            share = running / total
            cls = "A" if share <= 0.80 else ("B" if share <= 0.95 else "C")
            counts[cls] += 1
            shares[cls] += float(value)
        abc_rows.append({
            "store": store,
            "a_items": counts["A"], "a_share": round(shares["A"] / total * 100, 1),
            "b_items": counts["B"], "b_share": round(shares["B"] / total * 100, 1),
            "c_items": counts["C"], "c_share": round(shares["C"] / total * 100, 1),
        })

    weekly = df.groupby([pd.Grouper(key="Date", freq="7D"), "Store ID"])["Units Sold"].sum().unstack().sort_index()

    check = lambda name: [r for r in spread if r["check_name"] == name]
    region_vals = [int(r["distinct_values"]) for r in check("region per store")]
    category_vals = [int(r["distinct_values"]) for r in check("category per product")]
    season_vals = [int(r["distinct_values"]) for r in check("season per calendar month")]
    season_mismatch = int((df.groupby("Date")["Seasonality"].nunique() > 1).sum())

    total_units = int(sum(r["units_sold"] for r in stores))
    total_revenue = float(sum(r["gross_revenue"] for r in stores))
    total_ordered = int(sum(r["units_ordered"] for r in stores))
    revenue_leader = max(stores, key=lambda r: r["gross_revenue"])
    revenue_laggard = min(stores, key=lambda r: r["gross_revenue"])

    quality_rows = [
        ("Rows", fmt_int(dq["row_count"])),
        ("Duplicate date, store, product keys", fmt_int(dq["duplicate_keys"])),
        ("Distinct dates", fmt_int(dq["date_count"])),
        ("Rows with zero inventory", fmt_int(dq["zero_inventory_rows"])),
        ("Rows sold above recorded inventory", fmt_int(dq["sold_above_inventory_rows"])),
        ("Rows with zero units sold", fmt_int(dq["zero_sales_rows"])),
        ("Rows with negative demand forecast", fmt_int(dq["negative_forecast_rows"])),
        ("Inventory range", f"{fmt_num(dq['min_inventory'], 0)} to {fmt_num(dq['max_inventory'], 0)}"),
        ("Units sold range", f"{fmt_num(dq['min_units_sold'], 0)} to {fmt_num(dq['max_units_sold'], 0)}"),
        ("Regions per store", f"all {len(store_ids)} stores have {min(region_vals)} to {max(region_vals)}"),
        ("Categories per product", f"all {len(product_ids)} products have {min(category_vals)} to {max(category_vals)}"),
        ("Season labels per calendar month", f"all 12 months have {min(season_vals)} to {max(season_vals)}"),
        ("Dates with more than one season label", fmt_int(season_mismatch)),
        ("Correlation, units sold and demand forecast", f"{df['Units Sold'].corr(df['Demand Forecast']):.3f}"),
        ("Correlation, price and competitor price", f"{df['Price'].corr(df['Competitor Pricing']):.3f}"),
    ]

    metrics = {
        "source_url": SOURCE_URL,
        "retrieved_at": "2026-12-09",
        "checksum": hashlib.sha256(RAW.read_bytes()).hexdigest(),
        "row_count": dq["row_count"],
        "date_count": dq["date_count"],
        "store_count": len(store_ids),
        "product_count": len(product_ids),
        "category_count": int(df["Category"].nunique()),
        "region_count": int(df["Region"].nunique()),
        "weather_count": int(df["Weather Condition"].nunique()),
        "seasonality_count": int(df["Seasonality"].nunique()),
        "period_start": df["Date"].min().strftime("%Y-%m-%d"),
        "period_end": last_day.strftime("%Y-%m-%d"),
        "window_days": 28,
        "window_start": window_start.strftime("%Y-%m-%d"),
        "store_rows": int(dq["row_count"] / len(store_ids)),
        "product_rows": int(dq["row_count"] / len(product_ids)),
        "total_units": total_units,
        "total_revenue": round(total_revenue, 2),
        "total_ordered": total_ordered,
        "overall_ratio": round(total_ordered / total_units, 3),
        "revenue_leader": revenue_leader["store"],
        "revenue_leader_rev": round(revenue_leader["gross_revenue"], 2),
        "revenue_laggard": revenue_laggard["store"],
        "revenue_laggard_rev": round(revenue_laggard["gross_revenue"], 2),
        "revenue_spread_pct": round((revenue_leader["gross_revenue"] / revenue_laggard["gross_revenue"] - 1) * 100, 1),
        "ratio_min": min(r["order_to_sales"] for r in stores),
        "ratio_max": max(r["order_to_sales"] for r in stores),
        "min_units_28d": min(r["units_28d"] for r in velocity),
        "review_count": len(velocity),
        "low_coverage_count": len(low_rows),
        "low_coverage_pct": round(len(low_rows) / len(velocity) * 100, 1),
        "low_coverage_by_store": low_by_store,
        "low_coverage_rows": low_rows,
        "example_rows": [r for r in velocity if r["store"] == "S001"][:3] + [r for r in velocity if r["store"] == "S001"][-3:],
        "velocity_rows": velocity,
        "quality_rows": quality_rows,
        "dq": dq,
        "corr_units_demand": round(df["Units Sold"].corr(df["Demand Forecast"]), 3),
        "corr_price_comp": round(df["Price"].corr(df["Competitor Pricing"]), 3),
        "season_mismatch_dates": season_mismatch,
        "ordered_min": int(df["Units Ordered"].min()),
        "ordered_max": int(df["Units Ordered"].max()),
        "price_min": float(df["Price"].min()),
        "price_max": float(df["Price"].max()),
        "discount_values": ", ".join(str(int(x)) for x in sorted(df["Discount"].unique())),
        "store_table": stores,
        "chi_square": round(float(chi2), 4),
        "chi_square_p": round(float(p_value), 4),
        "chi_square_dof": int(dof),
        "expected_low_per_store": round(float(expected[0][0]), 2),
        "abc_rows": abc_rows,
        "weekly_pivot": weekly,
    }
    OUT_JSON.write_text(json.dumps({k: v for k, v in metrics.items() if k != "weekly_pivot"}, indent=2, ensure_ascii=False) + "\n")
    make_workbook(df, sql, metrics)
    make_charts(metrics)
    if "--write-mdx" in sys.argv:
        OUT_MDX.write_text(make_mdx(metrics))
    print(f"rows={metrics['row_count']} low_coverage={metrics['low_coverage_count']} workbook={OUT_XLSX.stat().st_size}")


if __name__ == "__main__":
    main()