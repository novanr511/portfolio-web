#!/usr/bin/env python3
"""Build static graphics for the data-note batch from its verified manifest."""
import json
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

MANIFEST = Path("docs/data-note-batch-2026-11-30.json")


def short_label(end):
    year = int(end[:4])
    return "FY" + str(year)


def main():
    data = json.loads(MANIFEST.read_text(encoding="utf8"))
    for article in data["articles"]:
        years = article["years"]
        labels = [short_label(y["end"]) for y in years]
        shares = [y["share"] for y in years]

        fig, ax = plt.subplots(figsize=(11, 6.2), dpi=110)
        ypos = list(range(len(labels)))
        colors = ["#8c8c8c"] * (len(labels) - 1) + ["#d95f02"]
        ax.barh(ypos, shares, height=0.58, color=colors, edgecolor="none")
        ax.set_yticks(ypos)
        ax.set_yticklabels(labels, fontsize=12)
        ax.invert_yaxis()
        upper = max(5, int(max(shares) + 1.2))
        ax.set_xlim(0, upper)
        ax.set_xticks(range(0, upper + 1, max(1, upper // 5)))
        ax.set_xlabel("Share of revenue, percent", fontsize=11)
        ax.grid(axis="x", color="#e6e6e6", linewidth=0.8, zorder=0)
        ax.set_axisbelow(True)
        for spine in ["top", "right", "left"]:
            ax.spines[spine].set_visible(False)
        ax.spines["bottom"].set_color("#cccccc")
        ax.tick_params(axis="both", length=0)

        for y, value in zip(ypos, shares):
            ax.text(value + upper * 0.012, y, format(value, ".3f") + "%", va="center", fontsize=11)

        title = article["company"] + " " + article["metric"] + " as share of revenue"
        fig.suptitle(title, fontsize=16, fontweight="bold", x=0.06, ha="left")
        fig.text(
            0.06,
            0.90,
            "Fiscal years " + labels[0] + " to " + labels[-1] + ". Calculated from SEC XBRL facts.",
            fontsize=11,
            color="#555555",
            ha="left",
        )
        fig.text(
            0.06,
            0.02,
            "Source: SEC XBRL company facts, retrieved " + data["retrieved_at"] + ".",
            fontsize=9,
            color="#666666",
            ha="left",
        )
        fig.subplots_adjust(left=0.12, right=0.95, top=0.83, bottom=0.14)

        out = Path("public") / article["graphic"].lstrip("/")
        out.parent.mkdir(parents=True, exist_ok=True)
        fig.savefig(out, dpi=110, facecolor="white")
        plt.close(fig)
        print("wrote " + str(out))


if __name__ == "__main__":
    main()
