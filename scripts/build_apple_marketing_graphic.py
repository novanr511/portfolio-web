#!/usr/bin/env python3
"""Build the static graphic for the Apple marketing data note.

The script fetches the SEC XBRL facts used by the article and computes the
share values. No value is typed into a design tool by hand.
"""
import json
import urllib.request
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

UA = {"User-Agent": "research contact@example.com"}
BASE = "https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/"
PERIODS = [
    ("FY2023", "2022-09-25", "2023-09-30"),
    ("FY2024", "2023-10-01", "2024-09-28"),
    ("FY2025", "2024-09-29", "2025-09-27"),
    ("FY2026", "2025-09-28", "2026-09-26"),
]
OUT = Path("public/images/data-notes/apple-marketing-spend-fy2026-1.png")


def annual(tag):
    url = BASE + tag + ".json"
    req = urllib.request.Request(url, headers=UA)
    data = json.load(urllib.request.urlopen(req, timeout=30))
    return {
        (row["start"], row["end"]): row["val"]
        for row in data["units"]["USD"]
        if row.get("form") == "10-K" and row.get("fp") == "FY"
    }


def main():
    expense = annual("SellingAndMarketingExpense")
    revenue = annual("RevenueFromContractWithCustomerExcludingAssessedTax")

    labels = []
    shares = []
    for label, start, end in PERIODS:
        key = (start, end)
        if key not in expense or key not in revenue:
            raise SystemExit("Missing SEC period: " + label)
        labels.append(label)
        shares.append(100 * expense[key] / revenue[key])

    OUT.parent.mkdir(parents=True, exist_ok=True)

    fig, ax = plt.subplots(figsize=(11, 6.2), dpi=110)
    ypos = list(range(len(labels)))
    colors = ["#8c8c8c"] * (len(labels) - 1) + ["#d95f02"]
    ax.barh(ypos, shares, height=0.58, color=colors, edgecolor="none")
    ax.set_yticks(ypos)
    ax.set_yticklabels(labels, fontsize=12)
    ax.invert_yaxis()
    ax.set_xlim(0, 5.3)
    ax.set_xticks([0, 1, 2, 3, 4, 5])
    ax.set_xlabel("Share of revenue, percent", fontsize=11)
    ax.grid(axis="x", color="#e6e6e6", linewidth=0.8, zorder=0)
    ax.set_axisbelow(True)
    for spine in ["top", "right", "left"]:
        ax.spines[spine].set_visible(False)
    ax.spines["bottom"].set_color("#cccccc")
    ax.tick_params(axis="both", length=0)

    for y, value in zip(ypos, shares):
        ax.text(value + 0.06, y, format(value, ".3f") + "%", va="center", fontsize=11)

    fig.suptitle(
        "Apple selling and marketing expense as a share of revenue",
        fontsize=17,
        fontweight="bold",
        x=0.06,
        ha="left",
    )
    fig.text(
        0.06,
        0.90,
        "Fiscal years FY2023 to FY2026. Calculated from SEC XBRL facts.",
        fontsize=11,
        color="#555555",
        ha="left",
    )
    fig.text(
        0.06,
        0.02,
        "Source: SEC XBRL company facts, retrieved 2026-11-29.",
        fontsize=9,
        color="#666666",
        ha="left",
    )
    fig.subplots_adjust(left=0.12, right=0.95, top=0.83, bottom=0.14)
    fig.savefig(OUT, dpi=110, facecolor="white")
    plt.close(fig)
    print("wrote " + str(OUT))


if __name__ == "__main__":
    main()
