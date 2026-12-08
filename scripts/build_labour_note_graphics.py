#!/usr/bin/env python3
"""Build static bar graphics for the Labour data-note tranche.

Reads a data-note manifest and writes one grayscale horizontal bar chart per
article to the path in its "graphic" field. Values are the REPORTED World Bank
observations from the manifest; nothing is recomputed or smoothed.

Usage: python3 scripts/build_labour_note_graphics.py [manifest.json]
"""
import json
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

MANIFEST = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("docs/data-note-batch-2026-12-08-51.json")


def main():
    data = json.loads(MANIFEST.read_text(encoding="utf8"))
    for article in data["articles"]:
        points = article["points"]
        labels = [point["label"] for point in points]
        values = [float(point["value"]) for point in points]

        fig, ax = plt.subplots(figsize=(11, 6.2), dpi=110)
        ypos = list(range(len(labels)))
        colors = ["#b3b3b3"] * (len(labels) - 1) + ["#4d4d4d"]
        ax.barh(ypos, values, height=0.56, color=colors, edgecolor="none")
        ax.set_yticks(ypos)
        ax.set_yticklabels(labels, fontsize=11)
        ax.invert_yaxis()

        upper = max(values) * 1.22 if max(values) > 0 else 1
        ax.set_xlim(0, upper)
        step = 20 if upper > 60 else 10
        ax.set_xticks(range(0, int(upper) + 1, step))
        ax.set_xlabel(article["display_unit"], fontsize=11)
        ax.grid(axis="x", color="#e6e6e6", linewidth=0.8, zorder=0)
        ax.set_axisbelow(True)
        for spine in ["top", "right", "left"]:
            ax.spines[spine].set_visible(False)
        ax.spines["bottom"].set_color("#cccccc")
        ax.tick_params(axis="both", length=0)
        ax.set_yticklabels(labels, fontsize=11, color="#333333")

        for y, value in zip(ypos, values):
            ax.text(value + upper * 0.012, y, format(value, ".1f") + "%", va="center", fontsize=10.5, color="#222222")

        fig.suptitle(
            article["metric"] + " in " + article["region"],
            fontsize=16,
            fontweight="bold",
            x=0.06,
            ha="left",
        )
        fig.text(
            0.06,
            0.895,
            article["period"] + ". Annual observations, World Bank Open Data.",
            fontsize=10.5,
            color="#555555",
            ha="left",
        )
        fig.text(
            0.06,
            0.02,
            "Source: World Bank Open Data, retrieved " + data["retrieved_at"] + ". Values are reported, not estimated here.",
            fontsize=8.5,
            color="#666666",
            ha="left",
        )
        fig.subplots_adjust(left=0.20, right=0.95, top=0.82, bottom=0.14)

        out = Path("public") / article["graphic"].lstrip("/")
        out.parent.mkdir(parents=True, exist_ok=True)
        fig.savefig(out, dpi=110, facecolor="white")
        plt.close(fig)
        print("wrote " + str(out))


if __name__ == "__main__":
    main()
