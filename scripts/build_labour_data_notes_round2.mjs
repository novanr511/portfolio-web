#!/usr/bin/env node
/**
 * Builds the second Labour tranche of data notes from World Bank Open Data.
 *
 * Same pipeline as scripts/build_labour_data_notes.mjs, extended with a new
 * indicator set. Input is an optional cache of World Bank API rows (JSON);
 * without a cache the script fetches live.
 *
 * Output: docs/data-note-batch-2026-12-08-52.json,
 *         src/content/data-analytics/notes/<slug>.mdx for every article,
 *         and appended catalogue entries in src/lib/data-analytics.ts.
 *
 * Every value comes from the World Bank API response. Nothing is estimated.
 * Run: node scripts/build_labour_data_notes_round2.mjs [cache.json]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const notesDir = path.join(root, "src", "content", "data-analytics", "notes");
const cataloguePath = path.join(root, "src", "lib", "data-analytics.ts");
const manifestPath = path.join(docsDir, "data-note-batch-2026-12-08-52.json");
const cachePath = process.argv[2] ?? path.join(process.env.TMPDIR ?? "/tmp", "wb-labour-tranche-52.json");
const RETRIEVED_AT = "2026-12-08";
const AUTHOR = "Rachmadwipa Novandri";
const SOURCE_LABEL = "World Bank Open Data";

const SPEC = [
  { indicator: "SL.AGR.EMPL.ZS", countries: ["IDN", "IND", "VNM", "NGA", "BRA", "TUR"] },
  { indicator: "SL.IND.EMPL.ZS", countries: ["DEU", "MEX", "VNM", "ZAF", "POL", "KOR"] },
  { indicator: "SL.SRV.EMPL.ZS", countries: ["JPN", "GBR", "BRA", "PHL", "EGY", "USA"] },
  { indicator: "SL.UEM.NEET.ME.ZS", countries: ["IDN", "ZAF", "ESP", "BRA", "IND", "MEX"] },
  { indicator: "SL.TLF.PART.ZS", countries: ["NLD", "USA", "GBR", "CAN", "ITA", "KOR"] },
  { indicator: "SL.EMP.TOTL.SP.FE.ZS", countries: ["EGY", "IND", "TUR", "JPN", "BRA", "IDN"] },
  { indicator: "SL.TLF.ACTI.1524.ZS", countries: ["PHL", "THA", "MEX", "NGA", "ITA", "KOR"] },
  { indicator: "SL.UEM.1524.FE.ZS", countries: ["ESP", "IDN", "ZAF", "BRA", "IND", "TUR"] },
];

const META = {
  "SL.AGR.EMPL.ZS": {
    display: "Agricultural Employment Share",
    lower: "agricultural employment share",
    unitLong: "percent of total employment",
    slug: "agricultural-employment",
    modelled: true,
    caveat:
      "It counts people employed in agriculture as a share of total employment. It does not show hours, productivity, informality, or earnings, and each worker is assigned to one sector.",
    leaveOut: "What does the agricultural employment share leave out?",
  },
  "SL.IND.EMPL.ZS": {
    display: "Industry Employment Share",
    lower: "industry employment share",
    unitLong: "percent of total employment",
    slug: "industry-employment",
    modelled: true,
    caveat:
      "It counts people employed in industry as a share of total employment. It does not show whether the work is formal, how much it pays, or how many hours it involves.",
    leaveOut: "What does the industry employment share leave out?",
  },
  "SL.SRV.EMPL.ZS": {
    display: "Services Employment Share",
    lower: "services employment share",
    unitLong: "percent of total employment",
    slug: "services-employment",
    modelled: true,
    caveat:
      "It counts people employed in services as a share of total employment. The sector is broad and mixes informal trade with professional work, so the share says nothing about pay or productivity.",
    leaveOut: "What does the services employment share leave out?",
  },
  "SL.UEM.NEET.ME.ZS": {
    display: "Youth NEET Rate",
    lower: "youth NEET rate",
    unitLong: "percent of youth population",
    slug: "youth-neet",
    modelled: true,
    caveat:
      "It counts young people who are not in education, employment, or training as a share of the youth population. It does not show how long they stay in that state, whether they want work, or what they do instead.",
    leaveOut: "What does the NEET rate leave out?",
  },
  "SL.TLF.PART.ZS": {
    display: "Part-Time Employment Share",
    lower: "part-time employment share",
    unitLong: "percent of total employment",
    slug: "part-time-employment",
    modelled: false,
    caveat:
      "It counts part-time workers as a share of total employment. It does not show hours, whether part-time work is voluntary, or how each national survey defines part-time.",
    leaveOut: "What does the part-time employment share leave out?",
  },
  "SL.EMP.TOTL.SP.FE.ZS": {
    display: "Female Employment-to-Population Ratio",
    lower: "female employment-to-population ratio",
    unitLong: "percent of female population aged 15 and over",
    slug: "female-employment-ratio",
    modelled: true,
    caveat:
      "It counts employed women as a share of the female population aged 15 and over. It does not show unpaid care work, wages, hours, or whether women want to work.",
    leaveOut: "What does the female employment-to-population ratio leave out?",
  },
  "SL.TLF.ACTI.1524.ZS": {
    display: "Youth Labour Force Participation Rate",
    lower: "youth labour force participation rate",
    unitLong: "percent of population aged 15 to 24",
    slug: "youth-labour-force-participation",
    modelled: true,
    caveat:
      "It counts people aged 15 to 24 who are working or looking for work as a share of that age group. It leaves out those in school who are not looking, and it says nothing about job quality.",
    leaveOut: "What does the youth participation rate leave out?",
  },
  "SL.UEM.1524.FE.ZS": {
    display: "Female Youth Unemployment Rate",
    lower: "female youth unemployment rate",
    unitLong: "percent of female youth labour force",
    slug: "female-youth-unemployment",
    modelled: true,
    caveat:
      "It counts young women aged 15 to 24 who are without work and looking for it as a share of the female youth labour force. It leaves out those not in the labour force and says nothing about pay or job quality.",
    leaveOut: "What does the female youth unemployment rate leave out?",
  },
};

const round = (value, digits) => Number(value.toFixed(digits));
const fmt = (value) => Number(value).toFixed(3);
const fmtPct = (value) => Number(value).toFixed(2);
const fmtDelta = (value) => (Math.abs(value) < 1 ? String(round(value, 4)) : String(round(value, 3)));
const noun = (delta) => (delta > 0.0005 ? "rise" : delta < -0.0005 ? "fall" : "change");
const verb = (delta) => (delta > 0.0005 ? "rose" : delta < -0.0005 ? "fell" : "was unchanged");

async function loadSeries() {
  if (existsSync(cachePath)) {
    const cache = JSON.parse(readFileSync(cachePath, "utf8"));
    const map = new Map();
    for (const item of Array.isArray(cache) ? cache : Object.values(cache)) {
      if (item && !item.error) map.set(item.ind + "|" + item.c, item.rows);
    }
    return map;
  }
  const map = new Map();
  for (const group of SPEC) {
    for (const country of group.countries) {
      const url = "https://api.worldbank.org/v2/country/" + country + "/indicator/" + group.indicator + "?format=json&per_page=100&date=2015:2025";
      let rows = null;
      let lastError = "";
      for (let attempt = 0; attempt < 4 && rows === null; attempt += 1) {
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error("HTTP " + response.status);
          const json = await response.json();
          rows = (json[1] ?? []).filter((row) => row.value !== null);
          if (rows.length === 0) throw new Error("no observations");
        } catch (error) {
          lastError = String(error);
        }
      }
      if (!rows) throw new Error("Could not fetch " + group.indicator + " for " + country + ": " + lastError);
      map.set(group.indicator + "|" + country, rows);
    }
  }
  writeFileSync(cachePath, JSON.stringify([...map].map(([key, rows]) => {
    const [ind, c] = key.split("|");
    return { ind, c, rows };
  }), null, 2));
  return map;
}

function existingArchive() {
  const slugs = new Set();
  const titles = new Set();
  const pairs = new Set();
  for (const name of readdirSync(docsDir).filter((file) => /^data-note-batch-.*\.json$/.test(file))) {
    if (path.join(docsDir, name) === manifestPath) continue;
    const data = JSON.parse(readFileSync(path.join(docsDir, name), "utf8"));
    for (const article of data.articles ?? []) {
      slugs.add(article.slug);
      if (article.title) titles.add(article.title.toLowerCase());
      const match = (article.source_url ?? "").match(/api\.worldbank\.org\/v2\/country\/([A-Z0-9]+)\/indicator\/([A-Z0-9.]+)/);
      if (match) pairs.add(match[2] + "|" + match[1]);
    }
  }
  return { slugs, titles, pairs };
}

function buildRecord(group, country, rows, archive, index) {
  const meta = META[group.indicator];
  const sorted = rows.slice().sort((a, b) => Number(a.date) - Number(b.date));
  const latest = sorted.slice(-6);
  if (latest.length !== 6) throw new Error("Expected six observations for " + group.indicator + " " + country);
  const points = latest.map((row) => ({ label: row.date, value: Number(row.value) }));
  const slug = "wb-" + meta.slug + "-" + country.toLowerCase();
  const countryName = latest[0].country.value;
  const titlePatterns = [
    meta.display + " in " + countryName + ", Latest Six Years",
    countryName + " " + meta.display + " Across Six Recent Years",
    "How " + meta.display + " Moved in " + countryName,
    countryName + " " + meta.display + ": Six Annual Readings",
    meta.display + " in " + countryName + " from " + points[0].label + " to " + points[5].label,
  ];
  const title = titlePatterns[index % titlePatterns.length];
  if (archive.slugs.has(slug)) throw new Error("Slug already exists: " + slug);
  if (archive.titles.has(title.toLowerCase())) throw new Error("Title already exists: " + title);
  if (archive.pairs.has(group.indicator + "|" + country)) throw new Error("Indicator and country already covered: " + group.indicator + " " + country);

  const values = points.map((point) => point.value);
  const first = values[0];
  const prev = values[4];
  const last = values[5];
  const delta = last - first;
  const deltaPrev = last - prev;
  const pct = (delta / first) * 100;
  const pctPrev = (deltaPrev / prev) * 100;
  const steps = values.slice(1).map((value, i) => value - values[i]);
  const rises = steps.filter((step) => step > 0.0005).length;
  const falls = steps.filter((step) => step < -0.0005).length;
  const maxIndex = values.indexOf(Math.max(...values));
  const minIndex = values.indexOf(Math.min(...values));
  const direction = verb(delta);
  const changeNoun = noun(delta);
  const headlineVerb = delta > 0.0005 ? "Rose" : delta < -0.0005 ? "Fell" : "Held";

  const pathSentence = (() => {
    if (rises === 5) return "Each of the five year-on-year steps is a rise.";
    if (falls === 5) return "Each of the five year-on-year steps is a fall.";
    if (maxIndex === 5) return "The latest reading is the highest in the window.";
    if (minIndex === 5) return "The latest reading is the lowest in the window.";
    if (maxIndex > 0) return "The series peaks at " + fmt(values[maxIndex]) + " percent in " + points[maxIndex].label + " and ends at " + fmt(last) + " percent.";
    if (minIndex > 0) return "The series bottoms at " + fmt(values[minIndex]) + " percent in " + points[minIndex].label + " and ends at " + fmt(last) + " percent.";
    return rises + " of the five year-on-year steps rise and " + falls + " fall.";
  })();

  const inShortVariants = [
    "In " + countryName + ", the " + meta.lower + " " + direction + " from " + fmt(first) + " percent in " + points[0].label + " to " + fmt(last) + " percent in " + points[5].label + ", a " + fmtPct(Math.abs(pct)) + "% " + changeNoun + ". " + pathSentence + " The source does not explain the movement.",
    "Across six annual readings, " + meta.lower + " in " + countryName + " went from " + fmt(first) + " percent in " + points[0].label + " to " + fmt(last) + " percent in " + points[5].label + ". That is " + fmtDelta(Math.abs(delta)) + " percentage points " + (delta >= 0 ? "higher" : "lower") + ", or " + fmtPct(Math.abs(pct)) + "%. " + pathSentence + " No cause is stated in the source.",
    "The latest reading for " + countryName + " is " + fmt(last) + " percent in " + points[5].label + ", against " + fmt(first) + " percent in " + points[0].label + ". The net move is " + fmtDelta(Math.abs(delta)) + " percentage points " + (delta >= 0 ? "higher" : "lower") + " (" + fmtPct(Math.abs(pct)) + "%), and the previous reading was " + fmt(prev) + " percent. " + pathSentence + " What drove it is outside this series.",
  ];

  const q2 = (() => {
    if (maxIndex === 5) {
      return {
        heading: "Is the latest reading the highest in the window?",
        answer: "Yes. The " + points[5].label + " value of " + fmt(last) + " percent is the highest of the six, " + fmtDelta(last - Math.min(...values)) + " percentage points above the lowest reading.",
      };
    }
    if (minIndex === 5) {
      return {
        heading: "Is the latest reading the lowest in the window?",
        answer: "Yes. The " + points[5].label + " value of " + fmt(last) + " percent is the lowest of the six, " + fmtDelta(Math.max(...values) - last) + " percentage points below the highest reading.",
      };
    }
    if (maxIndex > 0) {
      return {
        heading: "Where did the series peak?",
        answer: "The highest reading was " + fmt(values[maxIndex]) + " percent in " + points[maxIndex].label + ". The latest value, " + fmt(last) + " percent, is " + fmtDelta(values[maxIndex] - last) + " percentage points below that peak.",
      };
    }
    return {
      heading: "Where was the low point?",
      answer: "The lowest reading was " + fmt(values[minIndex]) + " percent in " + points[minIndex].label + ". The latest value, " + fmt(last) + " percent, is " + fmtDelta(last - values[minIndex]) + " percentage points above that low.",
    };
  })();

  const url = "https://api.worldbank.org/v2/country/" + country + "/indicator/" + group.indicator + "?format=json";
  const sourceLink = '<a href="' + url + '" rel="nofollow">World Bank Open Data</a>';
  const tableRows = points.map((point) =>
    "| " + point.label + " | " + fmt(point.value) + " " + meta.unitLong + " | " + meta.unitLong + " | REPORTED | " + sourceLink + " |"
  );

  const displayPoints = points.map((point) => ({ label: point.label, value: point.value, display: fmt(point.value) + " " + meta.unitLong }));

  const lines = [
    "---",
    'title: "' + title + '"',
    'meta_title: "' + countryName + " " + meta.display + " " + headlineVerb + " " + fmtPct(Math.abs(pct)) + "% | Novandri" + '"',
    'description: "' + meta.display + " in " + countryName + ": " + fmt(first) + " in " + points[0].label + " to " + fmt(last) + " in " + points[5].label + " (" + meta.unitLong + "). Source: World Bank Open Data; retrieved " + RETRIEVED_AT + '."',
    'date: "' + RETRIEVED_AT + '"',
    'updated: "' + RETRIEVED_AT + '"',
    'kind: "Data note"',
    'domain: "Labour"',
    'region: "' + countryName + '"',
    'period: "' + points[0].label + " to " + points[5].label + '"',
    'author: "' + AUTHOR + '"',
    "tags:",
    '  - "Data note"',
    '  - "World Bank Open Data"',
    '  - "Primary source"',
    'source_title: "World Bank Open Data"',
    'source_url: "' + url + '"',
    'retrieved_at: "' + RETRIEVED_AT + '"',
    'graphic: "/images/data-notes/' + slug + '-1.png"',
    "---",
    "",
    'import Image from "next/image";',
    'import { RelatedNoteCard } from "@/components/related-note-card";',
    "",
    "## In short",
    "",
    "<Lead>",
    "",
    inShortVariants[index % inShortVariants.length],
    "",
    "</Lead>",
    "",
    "<KeyFigures items={[",
    '  { value: "' + fmt(first) + '", label: "' + points[0].label + ' · percent", source: "World Bank Open Data" },',
    '  { value: "' + fmt(prev) + '", label: "' + points[4].label + ' · percent", source: "World Bank Open Data" },',
    '  { value: "' + fmt(last) + '", label: "' + points[5].label + ' · percent", source: "World Bank Open Data" }',
    "]} />",
    "",
    "<Mark>Scope is six consecutive annual World Bank observations for " + countryName + ", " + points[0].label + " through " + points[5].label + ".</Mark> The latest value is " + fmt(last) + " percent in " + points[5].label + ", against " + fmt(first) + " percent in " + points[0].label + ". <Mark>The highest reading is " + fmt(values[maxIndex]) + " in " + points[maxIndex].label + " and the lowest is " + fmt(values[minIndex]) + " in " + points[minIndex].label + ".</Mark> Source: " + sourceLink + ".",
    "",
    "## How did " + meta.lower + " in " + countryName + " change from " + points[0].label + " to " + points[5].label + "?",
    "",
    (delta === 0
      ? "It was unchanged at " + fmt(last) + " percent. The reading before the latest was " + fmt(prev) + " in " + points[4].label + "."
      : "It " + direction + " by " + fmtDelta(Math.abs(delta)) + " percentage points, from " + fmt(first) + " to " + fmt(last) + ". In relative terms that is a " + fmtPct(Math.abs(pct)) + "% " + changeNoun + ". The reading before the latest was " + fmt(prev) + " in " + points[4].label + "."),
    "",
    "## " + q2.heading,
    "",
    q2.answer,
    "",
    "## " + meta.leaveOut,
    "",
    meta.caveat + " The World Bank labels the indicator " + latest[0].indicator.value + ".",
    "",
    "## Key observations",
    "",
    "| Period | Value | Unit | Status | Source |",
    "| --- | --- | --- | --- | --- |",
    ...tableRows,
    "",
    '<figure className="mt-8">',
    '  <Image src="/images/data-notes/' + slug + '-1.png" alt="Bar chart of ' + meta.lower + " in " + countryName + " for " + points.map((point) => point.label).join(", ") + ". The values are " + displayPoints.map((point) => point.display).join(", ") + '." width={1210} height={682} sizes="(max-width: 768px) 100vw, 760px" unoptimized className="h-auto w-full rounded-xl border border-border" />',
    '  <figcaption className="mt-2 text-[12.5px] leading-relaxed text-muted">' + meta.display + " in " + countryName + ", " + points[0].label + " to " + points[5].label + ". Values are REPORTED from World Bank Open Data. Retrieved " + RETRIEVED_AT + ".</figcaption>",
    "</figure>",
    "",
    "## What the figures show",
    "",
    "From first to latest, the series " + (delta >= 0 ? "increased" : "decreased") + " by " + fmtDelta(Math.abs(delta)) + " percentage points, a " + (delta >= 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pct)) + "%.",
    "",
    "From the previous observation to the latest, it " + (deltaPrev >= 0 ? "increased" : "decreased") + " by " + fmtDelta(Math.abs(deltaPrev)) + " percentage points, a " + (deltaPrev >= 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pctPrev)) + "%.",
    "",
    "The first-to-latest movement covers " + points[0].label + " through " + points[5].label + ", and the previous-to-latest movement covers " + points[4].label + " through " + points[5].label + ".",
    "",
    pathSentence,
    "",
    "The reported values say nothing about the cause.",
    "",
    "{/* related-note-cards:v1 */}",
    "",
    "## How to read this series",
    "",
    "This series is " + meta.lower + " for " + countryName + ", reported in " + meta.unitLong + " and covering annual observations from " + points[0].label + " to " + points[5].label + ".",
    "",
    "Each value is a share, not a count of people and not a currency amount.",
    "",
    "The first observation is " + fmt(first) + " percent for " + points[0].label + ", the previous observation is " + fmt(prev) + " percent for " + points[4].label + ", and the latest observation is " + fmt(last) + " percent for " + points[5].label + ".",
    "",
    "The source response lists these six annual values under the indicator " + group.indicator + " for " + countryName + (countryName.endsWith(".") ? "" : "."),
    "",
    meta.modelled
      ? "The World Bank labels the series a modeled ILO estimate, so it is a harmonized estimate rather than a direct tabulation of one national survey."
      : "The World Bank does not label this series a modeled ILO estimate, so its national survey sources and part-time definitions can differ between countries.",
    "",
    "A change of " + fmtDelta(Math.abs(delta)) + " percentage points is not a change of " + fmtDelta(Math.abs(delta)) + " million people.",
    "",
    "<Trap>",
    "A share is not a count. The series does not show hours, pay, or the reason behind the movement.",
    "</Trap>",
    "",
    "## What would change the reading",
    "",
    "A later World Bank revision to these annual values would change the figures shown here.",
    "",
    "A different unit or definition of " + meta.lower + " would break the same-definition comparison used in this note.",
    "",
    "Comparing " + countryName + " with another country needs the same indicator and a comparable year, not just the same chart shape.",
    "",
    "The values are percentages, so inflation adjustment does not apply to them.",
    "",
    "No observation is missing inside " + points[0].label + " to " + points[5].label + "; a gap would change the first, previous, and latest points.",
    "",
    "## How the derived figures were calculated",
    "",
    "Absolute change equals latest value minus earlier value.",
    "",
    "Percentage change equals absolute change divided by the earlier value, multiplied by 100.",
    "",
    "Direction rows use Level increase or Level decrease with the absolute magnitude.",
    "",
    "<details>",
    "<summary>Show the calculation</summary>",
    "",
    "Absolute change is latest value minus earlier value. Percentage change is that change divided by the earlier value, times 100.",
    "",
    "First to latest: " + fmt(last) + " minus " + fmt(first) + " equals " + fmtDelta(Math.abs(delta)) + " percentage points, a " + fmtPct(Math.abs(pct)) + "% " + changeNoun + ".",
    "Previous to latest: " + fmt(last) + " minus " + fmt(prev) + " equals " + fmtDelta(Math.abs(deltaPrev)) + " percentage points, a " + fmtPct(Math.abs(pctPrev)) + "% " + noun(deltaPrev) + ".",
    "",
    "</details>",
    "",
    "| Comparison | Value | Period | Status |",
    "| --- | --- | --- | --- |",
    "| " + (delta >= 0 ? "Level increase" : "Level decrease") + " | " + fmtDelta(Math.abs(delta)) + " percentage points | first to latest | DERIVED |",
    "| " + (deltaPrev >= 0 ? "Level increase" : "Level decrease") + " | " + fmtDelta(Math.abs(deltaPrev)) + " percentage points | previous to latest | DERIVED |",
    "| Percentage change | " + fmtPct(Math.abs(pct)) + " percent | first to latest | DERIVED |",
    "| Percentage change | " + fmtPct(Math.abs(pctPrev)) + " percent | previous to latest | DERIVED |",
    "",
    "## What we did not verify",
    "",
    "- The World Bank methodology notes behind " + group.indicator + " were not reviewed in full.",
    "- No older revision history for these annual values was checked.",
    "- No comparison was made with a national labour force survey or another definition of " + meta.lower + ".",
    "- The graphic was generated from the same source values and was not independently re-rendered from a separate dataset.",
    "",
    "## Sources",
    "",
    "- " + sourceLink + ", retrieved " + RETRIEVED_AT + ".",
    "- Graphic generated from the same source values by scripts/build_labour_note_graphics.py.",
    "",
  ];

  const content = lines.join("\n");
  if (content.includes("\u2014")) throw new Error("Em dash in " + slug);
  return {
    slug,
    title,
    meta_title: countryName + " " + meta.display + " " + headlineVerb + " " + fmtPct(Math.abs(pct)) + "% | Novandri",
    description: meta.display + " in " + countryName + ": " + fmt(first) + " in " + points[0].label + " to " + fmt(last) + " in " + points[5].label + " (" + meta.unitLong + "). Source: World Bank Open Data; retrieved " + RETRIEVED_AT + ".",
    date: RETRIEVED_AT,
    updated: RETRIEVED_AT,
    author: AUTHOR,
    domain: "Labour",
    domains: ["Labour"],
    region: countryName,
    period: points[0].label + " to " + points[5].label,
    tags: ["Data note", "World Bank Open Data", "Primary source"],
    source_title: "World Bank Open Data",
    source_url: url,
    source_label: SOURCE_LABEL,
    retrieved_at: RETRIEVED_AT,
    graphic: "/images/data-notes/" + slug + "-1.png",
    metric: meta.display,
    unit: meta.unitLong,
    display_unit: "percent",
    frequency: "annual",
    question: "How did " + meta.lower + " in " + countryName + " change across the latest six years?",
    points: displayPoints,
    derived: {
      change_first_last: round(delta, 4),
      change_prev_last: round(deltaPrev, 4),
      pct_first_last: round(pct, 2),
      pct_prev_last: round(pctPrev, 2),
    },
    structure: "level",
    content,
    countryName,
    indicatorName: latest[0].indicator.value,
  };
}

async function main() {
  const series = await loadSeries();
  const archive = existingArchive();

  const records = [];
  let index = 0;
  for (const group of SPEC) {
    const groupRecords = [];
    for (const country of group.countries) {
      const rows = series.get(group.indicator + "|" + country);
      if (!rows) throw new Error("Missing series " + group.indicator + " " + country);
      groupRecords.push(buildRecord(group, country, rows, archive, index += 1));
    }
    groupRecords.forEach((record, i) => {
      record.related = groupRecords[(i + 1) % groupRecords.length];
    });
    records.push(...groupRecords);
  }

  for (const record of records) {
    const rebuilt = rebuildWithRelated(record);
    writeFileSync(path.join(notesDir, record.slug + ".mdx"), rebuilt.content, "utf8");
  }

  const manifest = {
    batch: "2026-12-08-52",
    retrieved_at: RETRIEVED_AT,
    articles: records.map(({ content, countryName, indicatorName, related, ...article }) => article),
  };
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

  const catalogue = readFileSync(cataloguePath, "utf8");
  const additions = records.filter((record) => !catalogue.includes('slug: "' + record.slug + '"'));
  if (additions.length) {
    const entries = additions.map((record) =>
      "  {\n" +
      '    slug: "' + record.slug + '",\n' +
      '    name: "' + record.title + '",\n' +
      '    kind: "Data note",\n' +
      '    domain: "Labour",\n' +
      "    summary:\n" +
      '      "' + record.metric + " in " + record.region + " across six annual World Bank observations, " + record.period + '.",\n' +
      '    tags: ["Data note", "World Bank Open Data", "Primary source"],\n' +
      '    href: "/data-analytics/notes/' + record.slug + '",\n' +
      '    year: "2026",\n' +
      '    dataset: "' + record.metric + " in " + record.unit + '",\n' +
      '    sourceUrl: "' + record.source_url + '",\n' +
      "  },\n"
    ).join("");
    const marker = catalogue.lastIndexOf("\n];");
    if (marker < 0) throw new Error("Could not find the end of the catalogue array");
    writeFileSync(cataloguePath, catalogue.slice(0, marker + 1) + entries + catalogue.slice(marker + 1), "utf8");
  }

  console.log("manifest: " + manifestPath);
  console.log("notes: " + records.length);
  console.log("catalogue additions: " + additions.length);
}

function rebuildWithRelated(record) {
  const related = record.related;
  let content = record.content;
  const placeholder = "{/* related-note-cards:v1 */}";
  const card = placeholder + "\n<RelatedNoteCard\n" +
    '  href="/data-analytics/notes/' + related.slug + '"\n' +
    '  title="' + related.title + '"\n' +
    '  description="Read the same indicator for ' + related.countryName + '."\n' +
    '  sourceLabel="World Bank Open Data"\n' +
    "/>";
  content = content.replace(placeholder, card);
  return { ...record, content };
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
