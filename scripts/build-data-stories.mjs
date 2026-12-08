#!/usr/bin/env node
/**
 * Builds the computed data behind the cross-country data stories.
 *
 * Input:  docs/data-note-batch-*.json (the same manifests the note pages read)
 * Output: src/lib/data-stories.generated.json
 *
 * Each story selects one indicator family and sorts the country rows for its
 * angle (latest snapshot, biggest movers, or distance from a peak). Narrative
 * text is written by hand in src/lib/data-stories.ts; this script only computes
 * figures that can be re-derived from the manifests.
 *
 * Run: node scripts/build-data-stories.mjs
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");

const manifests = readdirSync(docsDir)
  .filter((name) => /^data-note-batch-.*\.json$/.test(name))
  .sort()
  .flatMap((name) => JSON.parse(readFileSync(path.join(docsDir, name), "utf8")).articles ?? []);

function familyOf(entry) {
  const metric = entry.metric ?? "";
  if (/^Extreme poverty$|^Poverty headcount/.test(metric)) return "poverty";
  if (/^Life expectancy/.test(metric)) return "life-exp";
  if (/^Renewable electricity output/.test(metric)) return "renewables";
  if (/^Population aged 65/.test(metric)) return "pop65";
  if (/^Consumer price inflation/.test(metric)) return "inflation";
  return null;
}

const round = (value, digits = 3) => Number(value.toFixed(digits));

function buildStory(definition) {
  const rows = manifests
    .filter((entry) => familyOf(entry) === definition.family)
    .map((entry) => {
      const points = (entry.points ?? []).filter((point) => typeof point.value === "number");
      if (points.length < 2) return null;
      const first = points[0];
      const last = points[points.length - 1];
      const peak = points.reduce((best, point) => (point.value > best.value ? point : best), points[0]);
      const trough = points.reduce((worst, point) => (point.value < worst.value ? point : worst), points[0]);
      const change = last.value - first.value;
      return {
        slug: entry.slug,
        region: entry.region,
        unit: entry.unit,
        first: { label: first.label, value: round(first.value) },
        last: { label: last.label, value: round(last.value) },
        peak: { label: peak.label, value: round(peak.value) },
        trough: { label: trough.label, value: round(trough.value) },
        change: round(change),
        pct: first.value === 0 ? null : round((change / Math.abs(first.value)) * 100, 2),
        dropFromPeak: round(peak.value - last.value),
        points: points.length
      };
    })
    .filter(Boolean);

  const sorters = {
    latest: (a, b) => b.last.value - a.last.value,
    movers: (a, b) => (b.pct ?? 0) - (a.pct ?? 0),
    "drop-from-peak": (a, b) => b.dropFromPeak - a.dropFromPeak
  };
  rows.sort(sorters[definition.sort] ?? sorters.latest);

  const latest = rows.map((row) => row.last.value).sort((a, b) => a - b);
  const median = latest[Math.floor(latest.length / 2)];

  const sources = [
    ...new Map(
      manifests
        .filter((entry) => familyOf(entry) === definition.family)
        .map((entry) => [entry.source_url, { label: entry.source_label, url: entry.source_url }])
    ).values()
  ];

  return {
    slug: definition.slug,
    family: definition.family,
    unitLabel: rows[0]?.unit ?? "",
    sources,
    rows,
    summary: {
      countries: rows.length,
      latestMin: latest[0],
      latestMedian: median,
      latestMax: latest[latest.length - 1],
      risen: rows.filter((row) => row.change > 0).length,
      fallen: rows.filter((row) => row.change < 0).length,
      flat: rows.filter((row) => row.change === 0).length,
      topMover: rows[0].region,
      topMoverPct: rows[0].pct,
      biggestDrop: rows[rows.length - 1].region,
      biggestDropPct: rows[rows.length - 1].pct,
      years: [...new Set(rows.flatMap((row) => [row.first.label, row.last.label]))].length
    }
  };
}

const STORY_DEFS = [
  { slug: "extreme-poverty-who-cut-it-fastest", family: "poverty", sort: "movers" },
  { slug: "life-expectancy-the-2021-setback", family: "life-exp", sort: "drop-from-peak" },
  { slug: "renewable-electricity-share-what-it-measures", family: "renewables", sort: "latest" },
  { slug: "aging-japan-kenya-korea", family: "pop65", sort: "latest" },
  { slug: "inflation-the-2022-spike", family: "inflation", sort: "movers" }
];

const stories = Object.fromEntries(STORY_DEFS.map((definition) => [definition.slug, buildStory(definition)]));
const output = {
  generatedFrom: "docs/data-note-batch-*.json",
  note: "Computed figures only. Country windows differ; every row shows its own first and last year.",
  stories
};
writeFileSync(path.join(root, "src/lib/data-stories.generated.json"), JSON.stringify(output, null, 2) + "\n");
console.log("Wrote src/lib/data-stories.generated.json with " + Object.keys(stories).length + " stories.");
