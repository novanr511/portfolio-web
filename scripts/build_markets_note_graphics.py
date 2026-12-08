#!/usr/bin/env python3
"""Build static bar graphics for the Markets data-note tranche.

Reads a data-note manifest and writes one grayscale horizontal bar chart per
article to the path in its "graphic" field. Values are the REPORTED World Bank
observations from the manifest; nothing is recomputed or smoothed.

Handles current US dollar values, percent indicators (ratios, shares of GDP,
index changes) and counts of companies, and keeps the 1210x682 canvas used by
the archive.

Usage: python3 scripts/build_markets_note_graphics.py [manifest.json]
"""
import json
import math
import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter, MaxNLocator

MANIFEST = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("docs/data-note-batch-2026-12-08-58.json")


def nice_step(span):
    """Pick a tick step that keeps at most about eight gridlines."""
    for step in (1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000):
        if span / step <= 8:
            return step
    return 5000


def compact(value, _pos=None):
    magnitude = abs(value)
    sign = "-" if value < 0 else ""
    if magnitude >= 1_000_000_000_000:
        return f"{sign}{magnitude / 1_000_000_000_000:.1f}T"
    if magnitude >= 1_000_000_000:
        return f"{sign}{magnitude / 1_000_000_000:.1f}B"
    if magnitude >= 1_000_000:
        return f"{sign}{magnitude / 1_000_000:.1f}M"
    if magnitude >= 1_000:
        return f"{sign}{magnitude / 1_000:.0f}K"
    return f"{value:.0f}"


def main():
    data = json.loads(MANIFEST.read_text(encoding="utf8"))
    for article in data["articles"]:
        points = article["points"]
        labels = [point["label"] for point in points]
        values = [float(point["value"]) for point in points]
        unit = article["display_unit"]
        is_usd = unit == "current US$"
        is_count = unit == "companies"

        fig, ax = plt.subplots(figsize=(11, 6.2), dpi=110)
        ypos = list(range(len(labels)))
        colors = ["#b3b3b3"] * (len(labels) - 1) + ["#4d4d4d"]
        ax.barh(ypos, values, height=0.56, color=colors, edgecolor="none")
        ax.set_yticks(ypos)
        ax.set_yticklabels(labels, fontsize=11, color="#333333")
        ax.invert_yaxis()

        high = max(values)
        low = min(values)
        upper = high * 1.22 if high > 0 else (abs(low) * 0.12 if low < 0 else 1)
        lower = low * 1.18 if low < 0 else 0
        if upper <= lower:
            upper = lower + 1
        ax.set_xlim(lower, upper)

        if is_usd:
            ax.xaxis.set_major_formatter(FuncFormatter(compact))
            ax.xaxis.set_major_locator(MaxNLocator(nbins=7))
        elif is_count:
            ax.xaxis.set_major_formatter(FuncFormatter(lambda value, _pos: f"{value:,.0f}"))
            ax.xaxis.set_major_locator(MaxNLocator(nbins=7, integer=True))
        else:
            step = nice_step(upper - lower)
            start = math.floor(lower / step) * step
            ticks = []
            tick = start
            while tick <= upper + step * 0.001:
                ticks.append(tick)
                tick += step
            ax.set_xticks(ticks)

        ax.set_xlabel(unit, fontsize=11)
        ax.grid(axis="x", color="#e6e6e6", linewidth=0.8, zorder=0)
        ax.set_axisbelow(True)
        for spine in ["top", "right", "left"]:
            ax.spines[spine].set_visible(False)
        ax.spines["bottom"].set_color("#cccccc")
        ax.tick_params(axis="both", length=0)

        span = upper - lower
        for y, value in zip(ypos, values):
            if is_usd:
                text = compact(value)
            elif is_count:
                text = f"{value:,.0f}"
            else:
                text = format(value, ".1f") + "%"
            if value >= 0:
                ax.text(value + span * 0.012, y, text, va="center", ha="left", fontsize=10.5, color="#222222")
            else:
                ax.text(value - span * 0.012, y, text, va="center", ha="right", fontsize=10.5, color="#222222")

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
        fig.subplots_adjust(left=0.24, right=0.95, top=0.82, bottom=0.14)

        out = Path("public") / article["graphic"].lstrip("/")
        out.parent.mkdir(parents=True, exist_ok=True)
        fig.savefig(out, dpi=110, facecolor="white")
        plt.close(fig)
        print("wrote " + str(out))


if __name__ == "__main__":
    main()