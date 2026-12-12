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
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");

const batchManifests = readdirSync(docsDir)
  .filter((name) => /^data-note-batch-.*\.json$/.test(name))
  .sort()
  .flatMap((name) => JSON.parse(readFileSync(path.join(docsDir, name), "utf8")).articles ?? []);
// Wave-2 story inputs (docs/data-stories-wave2-input.json) feed the story
// generator only; they are not note pages, so they live outside the
// data-note-batch glob the notes pages read.
const wave2Path = path.join(docsDir, "data-stories-wave2-input.json");
const wave2Manifests = existsSync(wave2Path)
  ? JSON.parse(readFileSync(wave2Path, "utf8")).articles ?? []
  : [];
const manifests = [...batchManifests, ...wave2Manifests];

function familyOf(entry) {
  const metric = entry.metric ?? "";
  if (/^Extreme poverty$|^Poverty headcount/.test(metric)) return "poverty";
  if (/^Exports$/.test(metric)) return "exports";
  if (/^Imports$/.test(metric)) return "imports";
  if (/^Household consumption per capita$/.test(metric)) return "hh-cons-pc";
  if (/^Household consumption expenditure$/.test(metric)) return "hh-cons";
  if (/^Hospital beds$/.test(metric)) return "beds";
  if (/^Life expectancy/.test(metric)) return "life-exp";
  if (/^Renewable electricity output/.test(metric)) return "renewables";
  if (/^Population aged 65/.test(metric)) return "pop65";
  if (/^Consumer price inflation/.test(metric)) return "inflation";
  if (/^GDP per capita$/.test(metric)) return "gdp-pc";
  if (/^Unemployment rate/.test(metric) || /^Unemployment, total/.test(metric)) return "unemployment";
  if (/^Fertility rate/.test(metric)) return "fertility";
  if (/^DPT immunization coverage/.test(metric)) return "dpt";
  if (/^Current health expenditure$/.test(metric)) return "health-spend";
  if (/^Maternal mortality ratio$/.test(metric)) return "maternal";
  if (/^Population$/.test(metric)) return "population";
  if (/^Urban population share$/.test(metric)) return "urban";
  if (/^New business density$/.test(metric)) return "business";
  if (/^Electric power consumption per capita$/.test(metric)) return "power-pc";
  if (/^Energy use per capita$/.test(metric)) return "energy-pc";
  if (/^Labor force participation$/.test(metric)) return "labour";
  if (/^Electricity access$/.test(metric)) return "elec-access";
  if (/^Gini index/.test(metric)) return "gini";
  if (/^Internet users/.test(metric)) return "internet";
  if (/^CO2 emissions per capita/.test(metric)) return "co2";
  if (/^Electricity access, rural/.test(metric)) return "elec-access-rural";
  if (/^Electricity access, urban/.test(metric)) return "elec-access-urban";
  if (/^Prevalence of undernourishment/.test(metric)) return "undernourishment";
  if (/^Personal remittances received/.test(metric)) return "remittances";
  if (/^Forest area/.test(metric)) return "forest";
  if (/^Learning-adjusted years/.test(metric)) return "lays";
  if (/^Secondary school enrolment/.test(metric)) return "enrol-sec";
  if (/^Renewable electricity share \(Ember\)/.test(metric)) return "ember-renewable";
  return null;
}

const round = (value, digits = 3) => Number(value.toFixed(digits));
// The first reading is the denominator of every percentage, so keep an extra
// decimal when it is small: at three decimals 0.0635 becomes 0.064.
const firstValue = (value) => (value !== 0 && Math.abs(value) < 0.1 ? Number(value.toFixed(4)) : round(value));

function buildStory(definition) {
  const familyEntries = manifests.filter((entry) => familyOf(entry) === definition.family);
  const pairByRegion = definition.pairFamily
    ? new Map(
        manifests
          .filter((entry) => familyOf(entry) === definition.pairFamily)
          .map((entry) => [entry.region, entry])
      )
    : null;

  // A paired story keeps only countries that have both series, so the two
  // columns describe the same set of places. pairExcluded counts the rest.
  let pairExcluded = 0;
  const rows = [];
  for (const entry of familyEntries) {
    const points = (entry.points ?? []).filter((point) => typeof point.value === "number");
    if (points.length < 2) {
      if (pairByRegion) pairExcluded += 1;
      continue;
    }

    let pairFields = {};
    if (pairByRegion) {
      const pairEntry = pairByRegion.get(entry.region);
      const pairPoints = (pairEntry?.points ?? []).filter((point) => typeof point.value === "number");
      if (!pairEntry || pairPoints.length < 2) {
        pairExcluded += 1;
        continue;
      }
      const pairFirst = pairPoints[0];
      const pairLast = pairPoints[pairPoints.length - 1];
      pairFields = {
        pairSlug: pairEntry.slug,
        pairUnit: pairEntry.unit,
        pairFirst: { label: pairFirst.label, value: firstValue(pairFirst.value) },
        pairLast: { label: pairLast.label, value: round(pairLast.value) }
      };
    }

    const first = points[0];
    const last = points[points.length - 1];
    const peak = points.reduce((best, point) => (point.value > best.value ? point : best), points[0]);
    const trough = points.reduce((worst, point) => (point.value < worst.value ? point : worst), points[0]);
    const change = last.value - first.value;
    rows.push({
      slug: entry.slug,
      region: entry.region,
      unit: entry.unit,
      first: { label: first.label, value: firstValue(first.value) },
      last: { label: last.label, value: round(last.value) },
      peak: { label: peak.label, value: round(peak.value) },
      trough: { label: trough.label, value: round(trough.value) },
      // Four decimals for small changes keep them consistent with pct:
      // at three decimals a value near 0.01 can shift the ratio by over a point.
      change: Math.abs(change) < 1 ? round(change, 4) : round(change),
      pct: first.value === 0 ? null : round((change / Math.abs(first.value)) * 100, 2),
      dropFromPeak: round(peak.value - last.value),
      points: points.length,
      ...pairFields
    });
  }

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
      years: [...new Set(rows.flatMap((row) => [row.first.label, row.last.label]))].length,
      ...(pairByRegion ? { pairExcluded } : {})
    },
    ...(pairByRegion
      ? {
          pairFamily: definition.pairFamily,
          pairUnitLabel: rows[0]?.pairUnit ?? "",
          pairExcluded
        }
      : {})
  };
}

const STORY_DEFS = [
  { slug: "extreme-poverty-who-cut-it-fastest", family: "poverty", sort: "movers" },
  { slug: "life-expectancy-the-2021-setback", family: "life-exp", sort: "drop-from-peak" },
  { slug: "renewable-electricity-share-what-it-measures", family: "renewables", sort: "latest" },
  { slug: "aging-japan-kenya-korea", family: "pop65", sort: "latest" },
  { slug: "inflation-the-2022-spike", family: "inflation", sort: "movers" },
  { slug: "life-expectancy-the-latest-picture", family: "life-exp", sort: "latest" },
  { slug: "gdp-per-capita-who-moved-fastest", family: "gdp-pc", sort: "movers" },
  { slug: "unemployment-where-the-direction-changed", family: "unemployment", sort: "drop-from-peak" },
  { slug: "fertility-the-latest-picture", family: "fertility", sort: "latest" },
  { slug: "dpt-immunization-who-moved-fastest", family: "dpt", sort: "movers" },
  { slug: "health-spending-the-latest-picture", family: "health-spend", sort: "latest" },
  { slug: "maternal-mortality-who-moved-fastest", family: "maternal", sort: "movers" },
  { slug: "population-the-latest-picture", family: "population", sort: "latest" },
  { slug: "urban-share-the-latest-picture", family: "urban", sort: "latest" },
  { slug: "business-density-the-latest-picture", family: "business", sort: "latest" },
  { slug: "electricity-use-the-latest-picture", family: "power-pc", sort: "latest" },
  { slug: "energy-use-the-latest-picture", family: "energy-pc", sort: "latest" },
  { slug: "labour-force-participation-the-latest-picture", family: "labour", sort: "latest" },
  { slug: "electricity-access-where-it-falls-short", family: "elec-access", sort: "latest" },
  { slug: "extreme-poverty-the-latest-picture", family: "poverty", sort: "latest" },
  { slug: "exports-the-latest-picture", family: "exports", sort: "latest" },
  { slug: "imports-the-latest-picture", family: "imports", sort: "latest" },
  { slug: "household-consumption-the-latest-picture", family: "hh-cons", sort: "latest" },
  { slug: "hospital-beds-the-latest-picture", family: "beds", sort: "latest" },
  { slug: "renewable-electricity-who-moved-fastest", family: "renewables", sort: "movers" },
  { slug: "fertility-who-moved-fastest", family: "fertility", sort: "movers" },
  { slug: "aging-who-moved-fastest", family: "pop65", sort: "movers" },
  { slug: "life-expectancy-who-moved-fastest", family: "life-exp", sort: "movers" },
  { slug: "unemployment-the-latest-picture", family: "unemployment", sort: "latest" },
  { slug: "dpt-coverage-the-latest-picture", family: "dpt", sort: "latest" },
  { slug: "household-consumption-per-capita-the-latest-picture", family: "hh-cons-pc", sort: "latest" },
  { slug: "inflation-the-latest-picture", family: "inflation", sort: "latest" },
  { slug: "gdp-per-capita-the-latest-picture", family: "gdp-pc", sort: "latest" },
  { slug: "exports-who-moved-fastest", family: "exports", sort: "movers" },
  { slug: "imports-who-moved-fastest", family: "imports", sort: "movers" },
  { slug: "household-consumption-who-moved-fastest", family: "hh-cons", sort: "movers" },
  { slug: "population-who-moved-fastest", family: "population", sort: "movers" },
  { slug: "urban-share-who-moved-fastest", family: "urban", sort: "movers" },
  { slug: "business-density-who-moved-fastest", family: "business", sort: "movers" },
  { slug: "hospital-beds-who-moved-fastest", family: "beds", sort: "movers" },
  { slug: "extreme-poverty-where-it-stalled", family: "poverty", sort: "drop-from-peak" },
  { slug: "renewable-electricity-where-the-share-fell", family: "renewables", sort: "drop-from-peak" },
  { slug: "inflation-where-rates-came-back-down", family: "inflation", sort: "drop-from-peak" },
  { slug: "dpt-coverage-where-it-fell", family: "dpt", sort: "drop-from-peak" },
  { slug: "maternal-mortality-the-latest-picture", family: "maternal", sort: "latest" },
  { slug: "health-spending-who-moved-fastest", family: "health-spend", sort: "movers" },
  { slug: "labour-force-participation-who-moved-fastest", family: "labour", sort: "movers" },
  { slug: "electricity-use-who-moved-fastest", family: "power-pc", sort: "movers" },
  { slug: "energy-use-who-moved-fastest", family: "energy-pc", sort: "movers" },
  { slug: "population-where-it-is-shrinking", family: "population", sort: "drop-from-peak" },
  { slug: "urban-share-where-it-fell", family: "urban", sort: "drop-from-peak" },
  { slug: "business-density-where-it-fell", family: "business", sort: "drop-from-peak" },
  { slug: "labour-force-participation-where-it-fell", family: "labour", sort: "drop-from-peak" },
  { slug: "electricity-access-who-moved-fastest", family: "elec-access", sort: "movers" },
  { slug: "exports-where-the-total-fell", family: "exports", sort: "drop-from-peak" },
  { slug: "imports-where-the-total-fell", family: "imports", sort: "drop-from-peak" },
  { slug: "household-consumption-per-capita-who-moved-fastest", family: "hh-cons-pc", sort: "movers" },
  { slug: "unemployment-who-moved-fastest", family: "unemployment", sort: "movers" },
  { slug: "maternal-mortality-where-it-stalled", family: "maternal", sort: "drop-from-peak" },
  { slug: "gdp-per-capita-where-it-fell", family: "gdp-pc", sort: "drop-from-peak" },
  { slug: "household-consumption-where-it-fell", family: "hh-cons", sort: "drop-from-peak" },
  { slug: "health-spending-where-it-fell", family: "health-spend", sort: "drop-from-peak" },
  { slug: "hospital-beds-where-it-fell", family: "beds", sort: "drop-from-peak" },
  { slug: "household-consumption-per-capita-where-it-fell", family: "hh-cons-pc", sort: "drop-from-peak" },
  { slug: "electricity-use-where-it-fell", family: "power-pc", sort: "drop-from-peak" },
  { slug: "energy-use-where-it-fell", family: "energy-pc", sort: "drop-from-peak" },
  { slug: "electricity-access-where-it-fell", family: "elec-access", sort: "drop-from-peak" },
  { slug: "urban-share-where-it-recovered", family: "urban", sort: "movers" },
  { slug: "aging-where-it-accelerated", family: "pop65", sort: "movers" },
  { slug: "life-expectancy-and-gdp-per-capita", family: "life-exp", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "aging-and-fertility", family: "pop65", pairFamily: "fertility", sort: "latest" },
  { slug: "renewable-share-and-electricity-access", family: "renewables", pairFamily: "elec-access", sort: "latest" },
  { slug: "inflation-and-unemployment", family: "inflation", pairFamily: "unemployment", sort: "latest" },
  { slug: "dpt-coverage-and-maternal-mortality", family: "dpt", pairFamily: "maternal", sort: "latest" },
  { slug: "health-spending-and-hospital-beds", family: "health-spend", pairFamily: "beds", sort: "latest" },
  { slug: "extreme-poverty-and-gdp-per-capita", family: "poverty", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "population-and-urban-share", family: "population", pairFamily: "urban", sort: "latest" },
  { slug: "energy-and-electricity-use", family: "energy-pc", pairFamily: "power-pc", sort: "latest" },
  { slug: "business-density-and-unemployment", family: "business", pairFamily: "unemployment", sort: "latest" },
  { slug: "gdp-per-capita-and-household-consumption", family: "gdp-pc", pairFamily: "hh-cons-pc", sort: "latest" },
  { slug: "household-consumption-and-imports", family: "hh-cons", pairFamily: "imports", sort: "latest" },
  { slug: "imports-and-exports", family: "imports", pairFamily: "exports", sort: "latest" },
  { slug: "unemployment-and-labour-force-participation", family: "unemployment", pairFamily: "labour", sort: "latest" },
  { slug: "fertility-and-population", family: "fertility", pairFamily: "population", sort: "latest" },
  { slug: "hospital-beds-and-life-expectancy", family: "beds", pairFamily: "life-exp", sort: "latest" },
  { slug: "electricity-use-and-renewable-share", family: "power-pc", pairFamily: "renewables", sort: "latest" },
  { slug: "maternal-mortality-and-health-spending", family: "maternal", pairFamily: "health-spend", sort: "latest" },
  { slug: "urban-share-and-aging", family: "urban", pairFamily: "pop65", sort: "latest" },
  { slug: "dpt-coverage-and-gdp-per-capita", family: "dpt", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "extreme-poverty-and-life-expectancy", family: "poverty", pairFamily: "life-exp", sort: "latest" },
  { slug: "inflation-and-gdp-per-capita", family: "inflation", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "renewable-share-and-energy-use", family: "renewables", pairFamily: "energy-pc", sort: "latest" },
  { slug: "labour-force-participation-and-population", family: "labour", pairFamily: "population", sort: "latest" },
  { slug: "exports-and-gdp-per-capita", family: "exports", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "household-consumption-and-unemployment", family: "hh-cons-pc", pairFamily: "unemployment", sort: "latest" },
  { slug: "hospital-beds-and-aging", family: "beds", pairFamily: "pop65", sort: "latest" },
  { slug: "electricity-access-and-gdp-per-capita", family: "elec-access", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "maternal-mortality-and-fertility", family: "maternal", pairFamily: "fertility", sort: "latest" },
  { slug: "business-density-and-population", family: "business", pairFamily: "population", sort: "latest" },
  { slug: "energy-use-and-life-expectancy", family: "energy-pc", pairFamily: "life-exp", sort: "latest" },
  { slug: "gini-the-latest-picture", family: "gini", sort: "latest" },
  { slug: "gini-who-moved-fastest", family: "gini", sort: "movers" },
  { slug: "gini-and-gdp-per-capita", family: "gini", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "internet-users-the-latest-picture", family: "internet", sort: "latest" },
  { slug: "internet-users-who-moved-fastest", family: "internet", sort: "movers" },
  { slug: "internet-users-where-it-stalled", family: "internet", sort: "drop-from-peak" },
  { slug: "co2-emissions-the-latest-picture", family: "co2", sort: "latest" },
  { slug: "co2-and-gdp-per-capita", family: "co2", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "electricity-access-rural-vs-urban", family: "elec-access-rural", pairFamily: "elec-access-urban", sort: "latest" },
  { slug: "undernourishment-the-latest-picture", family: "undernourishment", sort: "latest" },
  { slug: "undernourishment-where-it-rose", family: "undernourishment", sort: "movers" },
  { slug: "remittances-the-latest-picture", family: "remittances", sort: "latest" },
  { slug: "remittances-who-moved-fastest", family: "remittances", sort: "movers" },
  { slug: "forest-area-the-latest-picture", family: "forest", sort: "latest" },
  { slug: "forest-area-where-it-fell", family: "forest", sort: "drop-from-peak" },
  { slug: "learning-adjusted-years-the-latest-picture", family: "lays", sort: "latest" },
  { slug: "learning-adjusted-years-and-gdp-per-capita", family: "lays", pairFamily: "gdp-pc", sort: "latest" },
  { slug: "electricity-mix-where-power-comes-from", family: "ember-renewable", sort: "latest" }
];

const stories = Object.fromEntries(STORY_DEFS.map((definition) => [definition.slug, buildStory(definition)]));
const output = {
  generatedFrom: "docs/data-note-batch-*.json",
  note: "Computed figures only. Country windows differ; every row shows its own first and last year.",
  stories
};
writeFileSync(path.join(root, "src/lib/data-stories.generated.json"), JSON.stringify(output, null, 2) + "\n");
console.log("Wrote src/lib/data-stories.generated.json with " + Object.keys(stories).length + " stories.");
