#!/usr/bin/env python3
"""Build static bar graphics for level-metric data notes from the manifest."""
import json
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt

import sys
MANIFEST = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("docs/data-note-batch-2026-11-30-02.json")


def main():
    data = json.loads(MANIFEST.read_text(encoding="utf8"))
    for article in data["articles"]:
        points = article["points"]
        labels = [p["label"] for p in points]
        values = [p["value"] for p in points]
        displays = [p["display"] for p in points]

        fig, ax = plt.subplots(figsize=(11, 6.2), dpi=110)
        ypos = list(range(len(labels)))
        colors = ["#8c8c8c"] * (len(labels) - 1) + ["#d95f02"]
        ax.barh(ypos, values, height=0.58, color=colors, edgecolor="none")
        ax.set_yticks(ypos)
        ax.set_yticklabels(labels, fontsize=11)
        ax.invert_yaxis()
        upper = max(values) * 1.18 if max(values) > 0 else 1
        ax.set_xlim(0, upper)
        ax.set_xlabel(article["display_unit"], fontsize=11)
        ax.grid(axis="x", color="#e6e6e6", linewidth=0.8, zorder=0)
        ax.set_axisbelow(True)
        for spine in ["top", "right", "left"]:
            ax.spines[spine].set_visible(False)
        ax.spines["bottom"].set_color("#cccccc")
        ax.tick_params(axis="both", length=0)

        for y, label in zip(ypos, displays):
            ax.text(upper * 0.01, y, label, va="center", fontsize=10)

        fig.suptitle(
            article["metric"] + " in " + article["region"],
            fontsize=16,
            fontweight="bold",
            x=0.06,
            ha="left",
        )
        fig.text(0.06, 0.90, str(len(points)) + " reported observations from " + article["source_title"], fontsize=10, color="#555555", ha="left")
        fig.text(
            0.06,
            0.02,
            "Source: " + article["source_title"] + ", retrieved " + data["retrieved_at"] + ".",
            fontsize=8,
            color="#666666",
            ha="left",
        )
        fig.subplots_adjust(left=0.20, right=0.95, top=0.83, bottom=0.14)

        out = Path("public") / article["graphic"].lstrip("/")
        out.parent.mkdir(parents=True, exist_ok=True)
        fig.savefig(out, dpi=110, facecolor="white")
        plt.close(fig)
        print("wrote " + str(out))


if __name__ == "__main__":
    main()
