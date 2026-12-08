#!/usr/bin/env node
/**
 * Builds the Business category expansion of the data-note archive from
 * World Bank Open Data. Same pipeline as scripts/build_labour_data_notes_round3.mjs,
 * generalized for share indicators (percent of GDP) and count indicators
 * (registered businesses). Input is an optional cache of World Bank API rows.
 *
 * Output: docs/data-note-batch-2026-12-08-54.json,
 *         src/content/data-analytics/notes/<slug>.mdx for every article,
 *         and appended catalogue entries in src/lib/data-analytics.ts.
 *
 * Every value comes from the World Bank API response. Nothing is estimated.
 * Run: node scripts/build_business_data_notes_round1.mjs [cache.json]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const notesDir = path.join(root, "src", "content", "data-analytics", "notes");
const cataloguePath = path.join(root, "src", "lib", "data-analytics.ts");
const manifestName = "data-note-batch-2026-12-08-54.json";
const manifestPath = path.join(docsDir, manifestName);
const cachePath = process.argv[2] ?? path.join(process.env.TMPDIR ?? "/tmp", "wb-business-tranche-54.json");
const RETRIEVED_AT = "2026-12-08";
const AUTHOR = "Rachmadwipa Novandri";
const SOURCE_LABEL = "World Bank Open Data";
const DOMAIN = "Business";

const SPEC = [
  { indicator: "IC.BUS.NREG", countries: ["IDN", "DEU", "IND", "BRA", "GBR", "JPN", "MEX", "KEN", "NGA", "VNM"] },
  { indicator: "NV.IND.MANF.ZS", countries: ["ESP", "DEU", "FRA", "ITA", "KOR", "IDN", "IND", "BRA", "TUR", "MEX", "ZAF", "VNM"] },
  { indicator: "NV.IND.TOTL.ZS", countries: ["FRA", "GBR", "DEU", "ITA", "ESP", "KOR", "JPN", "IND", "IDN", "BRA", "MEX", "TUR"] },
  { indicator: "NV.SRV.TOTL.ZS", countries: ["AUS", "NLD", "DNK", "FIN", "SWE", "TUR", "CHE", "POL", "AUT", "GRC", "ZAF", "KEN"] },
  { indicator: "FD.AST.PRVT.GD.ZS", countries: ["GBR", "USA", "FRA", "AUS", "TUR", "SWE", "POL", "AUT", "NLD", "DNK"] },
];

const META = {
  "IC.BUS.NREG": {
    display: "New Business Registrations",
    lower: "new business registrations",
    unitLong: "registered businesses",
    unitShort: "registered businesses",
    slug: "new-business-registrations",
    kind: "count",
    caveat:
      "It counts businesses newly registered in a year. It does not show how many closed, how many survived, how large they are, or how much they earn.",
    leaveOut: "What does the registration count leave out?",
  },
  "NV.IND.MANF.ZS": {
    display: "Manufacturing Value Added Share of GDP",
    lower: "manufacturing value added share",
    unitLong: "percent of GDP",
    unitShort: "percent",
    slug: "manufacturing-value-added-share",
    kind: "share",
    caveat:
      "It measures manufacturing value added as a share of GDP. It does not show manufacturing employment, the volume of output, or whether the sector grew in money terms.",
    leaveOut: "What does the manufacturing share leave out?",
  },
  "NV.IND.TOTL.ZS": {
    display: "Industry Value Added Share of GDP",
    lower: "industry value added share",
    unitLong: "percent of GDP",
    unitShort: "percent",
    slug: "industry-value-added-share",
    kind: "share",
    caveat:
      "It covers industry including construction as a share of GDP. It does not separate mining, utilities and manufacturing, and it says nothing about employment or output volumes.",
    leaveOut: "What does the industry share leave out?",
  },
  "NV.SRV.TOTL.ZS": {
    display: "Services Value Added Share of GDP",
    lower: "services value added share",
    unitLong: "percent of GDP",
    unitShort: "percent",
    slug: "services-value-added-share",
    kind: "share",
    caveat:
      "It measures services value added as a share of GDP. It aggregates many service activities, so it does not show which service grew or whether the work is well paid.",
    leaveOut: "What does the services share leave out?",
  },
  "FD.AST.PRVT.GD.ZS": {
    display: "Domestic Credit to the Private Sector by Banks",
    lower: "domestic credit to the private sector by banks",
    unitLong: "percent of GDP",
    unitShort: "percent",
    slug: "domestic-credit-private-sector",
    kind: "share",
    caveat:
      "It measures bank credit to the private sector as a share of GDP. It does not show who borrows, at what rate, for what purpose, or whether the loans are repaid.",
    leaveOut: "What does the credit share leave out?",
  },
};

const round = (value, digits) => Number(value.toFixed(digits));
const withArticle = (text) => (/^(8|11|18)/.test(text) ? "an " : "a ") + text;
const fmtPct = (value) => Number(value).toFixed(2);
const noun = (delta) => (delta > 0.0005 ? "rise" : delta < -0.0005 ? "fall" : "change");
const verb = (delta) => (delta > 0.0005 ? "rose" : delta < -0.0005 ? "fell" : "was unchanged");

function fmtValue(value, kind) {
  if (kind === "count") {
    const digits = Number.isInteger(value) ? 0 : 1;
    return Number(value).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: digits });
  }
  return Number(value).toFixed(3);
}

function fmtDelta(value, kind) {
  if (kind === "count") {
    return Number(value).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }
  return Math.abs(value) < 1 ? String(round(value, 4)) : String(round(value, 3));
}

function latestSixConsecutive(rows) {
  const byYear = new Map();
  for (const row of rows) byYear.set(Number(row.date), row);
  const years = [...byYear.keys()].sort((a, b) => a - b);
  for (let end = years[years.length - 1]; end >= years[0] + 5; end -= 1) {
    const window = [];
    for (let year = end - 5; year <= end; year += 1) {
      const row = byYear.get(year);
      if (!row) {
        window.length = 0;
        break;
      }
      window.push(row);
    }
    if (window.length === 6) return window.sort((a, b) => Number(a.date) - Number(b.date));
  }
  return null;
}

async function loadSeries() {
  if (existsSync(cachePath)) {
    const cache = JSON.parse(readFileSync(cachePath, "utf8"));
    const map = new Map();
    for (const [key, item] of Object.entries(cache)) {
      if (item && !item.error && Array.isArray(item.rows)) map.set(key, item.rows);
    }
    return map;
  }
  const map = new Map();
  for (const group of SPEC) {
    for (const country of group.countries) {
      const url = "https://api.worldbank.org/v2/country/" + country + "/indicator/" + group.indicator + "?format=json&per_page=100&date=2010:2025";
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
    if (name === manifestName) continue;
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

const titlePatterns = [
  (m, c, y0, y5) => m.display + " in " + c + ", " + y0 + " to " + y5,
  (m, c) => c + " " + m.display + " Across Six Recent Years",
  (m, c) => "How " + m.display + " Moved in " + c,
  (m, c) => c + " " + m.display + ": Six Annual Readings",
  (m, c) => "Six Years of " + m.display + " in " + c,
  (m, c) => "Tracking " + m.display + " in " + c,
  (m, c, y0, y5) => m.display + " in " + c + " from " + y0 + " to " + y5,
  (m, c, y0, y5) => c + " " + m.display + ", " + y0 + " to " + y5,
];

const leadOpens = [
  (x) => "In " + x.country + ", " + x.lower + " went from " + x.v0 + " " + x.unitLong + " in " + x.y0 + " to " + x.v5 + " in " + x.y5 + ", " + withArticle(x.pctAbs + "%") + " " + x.changeNoun + ".",
  (x) => "Across six annual readings, " + x.lower + " in " + x.country + " moved from " + x.v0 + " " + x.unitLong + " (" + x.y0 + ") to " + x.v5 + " (" + x.y5 + ").",
  (x) => "The latest reading for " + x.country + " is " + x.v5 + " " + x.unitLong + " in " + x.y5 + ", against " + x.v0 + " in " + x.y0 + ".",
  (x) => "For " + x.country + ", " + x.lower + " stood at " + x.v0 + " " + x.unitLong + " in " + x.y0 + " and " + x.v5 + " in " + x.y5 + ".",
  (x) => "The window from " + x.y0 + " to " + x.y5 + " holds six readings for " + x.country + ", starting at " + x.v0 + " " + x.unitLong + " and ending at " + x.v5 + ".",
  (x) => x.country + " ended the window at " + x.v5 + " " + x.unitLong + " in " + x.y5 + ", from " + x.v0 + " in " + x.y0 + ".",
];

const leadCloses = [
  "The source does not explain the movement.",
  "No cause is stated in the source.",
  "Nothing in the series explains why.",
  "The series gives no reason for it.",
];

const howToReadOpens = [
  (x) => "This series is " + x.lower + " for " + x.country + ", reported in " + x.unitLong + " across annual observations from " + x.y0 + " to " + x.y5 + ".",
  (x) => x.display + " for " + x.country + " is reported in " + x.unitLong + ", with one value per year from " + x.y0 + " to " + x.y5 + ".",
  (x) => "The chart plots " + x.lower + " in " + x.country + " in " + x.unitLong + " between " + x.y0 + " and " + x.y5 + ".",
  (x) => "Read each bar as one calendar year of " + x.lower + " for " + x.country + ", measured in " + x.unitLong + ".",
  (x) => x.country + " appears here once per year, " + x.y0 + " through " + x.y5 + ", with " + x.lower + " in " + x.unitLong + ".",
  (x) => "The six values below are consecutive annual readings of " + x.lower + " for " + x.country + ", in " + x.unitLong + ".",
];

function pathVariants(values, points, fmt, kind) {
  const steps = values.slice(1).map((value, i) => value - values[i]);
  const rises = steps.filter((step) => step > 0.0005).length;
  const falls = steps.filter((step) => step < -0.0005).length;
  const maxIndex = values.indexOf(Math.max(...values));
  const minIndex = values.indexOf(Math.min(...values));
  const last = values[values.length - 1];
  const variants = [];
  if (rises === 5) variants.push("Each of the five year-on-year steps is a rise.");
  if (falls === 5) variants.push("Each of the five year-on-year steps is a fall.");
  if (maxIndex === 5) variants.push("The latest reading is the highest in the window.");
  else if (minIndex === 5) variants.push("The latest reading is the lowest in the window.");
  else if (maxIndex > 0) variants.push("The series peaks at " + fmt(values[maxIndex], kind) + " in " + points[maxIndex].label + " and ends at " + fmt(last, kind) + ".");
  else if (minIndex > 0) variants.push("The series bottoms at " + fmt(values[minIndex], kind) + " in " + points[minIndex].label + " and ends at " + fmt(last, kind) + ".");
  variants.push(rises + " of the five year-on-year steps rise and " + falls + " fall.");
  variants.push("The highest value is " + fmt(values[maxIndex], kind) + " (" + points[maxIndex].label + ") and the lowest is " + fmt(values[minIndex], kind) + " (" + points[minIndex].label + ").");
  return variants;
}

function buildRecord(group, country, rows, archive, index, usedTitles) {
  const meta = META[group.indicator];
  const kind = meta.kind;
  const window = latestSixConsecutive(rows);
  if (!window) throw new Error("Expected six consecutive observations for " + group.indicator + " " + country);
  const points = window.map((row) => ({ label: String(row.date), value: Number(row.value) }));
  const countryName = window[0].country.value;
  const indicatorName = window[0].indicator.value;
  const slug = "wb-" + meta.slug + "-" + country.toLowerCase();

  const y0 = points[0].label;
  const y5 = points[5].label;
  const values = points.map((point) => point.value);
  const first = values[0];
  const prev = values[4];
  const last = values[5];
  const delta = last - first;
  const deltaPrev = last - prev;
  const pct = (delta / first) * 100;
  const pctPrev = (deltaPrev / prev) * 100;
  const direction = verb(delta);
  const changeNoun = noun(delta);
  const headlineVerb = delta > 0.0005 ? "Rose" : delta < -0.0005 ? "Fell" : "Held";
  const deltaUnit = kind === "count" ? "registered businesses" : "percentage points";

  const title = titlePatterns[index % titlePatterns.length](meta, countryName, y0, y5);
  if (archive.slugs.has(slug)) throw new Error("Slug already exists: " + slug);
  if (archive.titles.has(title.toLowerCase()) || usedTitles.has(title.toLowerCase())) throw new Error("Title already exists: " + title);
  if (archive.pairs.has(group.indicator + "|" + country)) throw new Error("Indicator and country already covered: " + group.indicator + " " + country);
  usedTitles.add(title.toLowerCase());

  const ctx = {
    country: countryName,
    lower: meta.lower,
    display: meta.display,
    unitLong: meta.unitLong,
    y0,
    y5,
    v0: fmtValue(first, kind),
    v5: fmtValue(last, kind),
    pctAbs: fmtPct(Math.abs(pct)),
    changeNoun,
  };

  const pathAll = pathVariants(values, points, fmtValue, kind);
  const pathPick = pathAll[(index + Math.floor(index / 6)) % pathAll.length];
  const lead = leadOpens[index % leadOpens.length](ctx) + " " + pathPick + " " + leadCloses[(index * 3 + 2) % leadCloses.length];
  const steps = values.slice(1).map((value, i) => value - values[i]);
  const stepRises = steps.filter((step) => step > 0.0005).length;
  const stepFalls = steps.filter((step) => step < -0.0005).length;
  const bodyPath = stepRises + (stepRises === 1 ? " step is a rise" : " steps are rises") + " and " + stepFalls + (stepFalls === 1 ? " step is a fall" : " steps are falls") + " across the five year-on-year comparisons.";

  const maxIndex = values.indexOf(Math.max(...values));
  const minIndex = values.indexOf(Math.min(...values));
  const q2 = (() => {
    if (maxIndex === 5) {
      return {
        heading: "Is the latest reading the highest in the window?",
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the highest of the six, " + fmtDelta(last - Math.min(...values), kind) + " " + deltaUnit + " above the lowest reading.",
      };
    }
    if (minIndex === 5) {
      return {
        heading: "Is the latest reading the lowest in the window?",
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the lowest of the six, " + fmtDelta(Math.max(...values) - last, kind) + " " + deltaUnit + " below the highest reading.",
      };
    }
    if (maxIndex > 0) {
      return {
        heading: "Where did the series peak?",
        answer: "The highest reading was " + fmtValue(values[maxIndex], kind) + " in " + points[maxIndex].label + ". The latest value, " + fmtValue(last, kind) + ", is " + fmtDelta(values[maxIndex] - last, kind) + " " + deltaUnit + " below that peak.",
      };
    }
    return {
      heading: "Where was the low point?",
      answer: "The lowest reading was " + fmtValue(values[minIndex], kind) + " in " + points[minIndex].label + ". The latest value, " + fmtValue(last, kind) + ", is " + fmtDelta(last - values[minIndex], kind) + " " + deltaUnit + " above that low.",
    };
  })();

  const url = "https://api.worldbank.org/v2/country/" + country + "/indicator/" + group.indicator + "?format=json";
  const sourceLink = '<a href="' + url + '" rel="nofollow">World Bank Open Data</a>';
  const displayPoints = points.map((point) => ({ label: point.label, value: point.value, display: fmtValue(point.value, kind) + " " + meta.unitLong }));
  const tableRows = points.map((point) =>
    "| " + point.label + " | " + fmtValue(point.value, kind) + " " + meta.unitLong + " | " + meta.unitLong + " | REPORTED | " + sourceLink + " |"
  );

  const shareOrCountLine = kind === "count"
    ? "Each value is a count of newly registered businesses, not a share and not a currency amount."
    : "Each value is a share of GDP, not a count of people and not a currency amount.";
  const scaleLine = kind === "count"
    ? "A change of " + fmtDelta(Math.abs(delta), kind) + " registrations is a change in a flow, not in the stock of active businesses."
    : "A change of " + fmtDelta(Math.abs(delta), kind) + " percentage points is not a change of " + fmtDelta(Math.abs(delta), kind) + " percent in value added; GDP itself can move at the same time.";
  const trapLine = kind === "count"
    ? "A count of registrations is not a count of active businesses. The series does not show closures, survival, or the reason behind the movement."
    : "A share is not a count. The series does not show the underlying money amounts or the reason behind the movement.";
  const inflationLine = kind === "count"
    ? "The values are counts, not currency amounts, so inflation adjustment does not apply."
    : "The values are ratios of current-price values to current-price GDP, so no separate inflation adjustment was applied.";
  const definitionLine = kind === "count"
    ? "The values count registrations, so they depend on what a country treats as a new registration."
    : "The values are percentages of GDP, so a change in GDP alone can move the share without any change in the sector.";
  const methodLine = "The API response does not document the underlying survey, registry, or accounting source behind each country's value.";

  const lines = [
    "---",
    'title: "' + title + '"',
    'meta_title: "' + countryName + " " + meta.display + " " + headlineVerb + " " + fmtPct(Math.abs(pct)) + "% | Novandri" + '"',
    'description: "' + meta.display + " in " + countryName + ": " + fmtValue(first, kind) + " in " + y0 + " to " + fmtValue(last, kind) + " in " + y5 + " (" + meta.unitLong + "). Source: World Bank Open Data; retrieved " + RETRIEVED_AT + '."',
    'date: "' + RETRIEVED_AT + '"',
    'updated: "' + RETRIEVED_AT + '"',
    'kind: "Data note"',
    'domain: "' + DOMAIN + '"',
    'region: "' + countryName + '"',
    'period: "' + y0 + " to " + y5 + '"',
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
    lead,
    "",
    "</Lead>",
    "",
    "<KeyFigures items={[",
    '  { value: "' + fmtValue(first, kind) + '", label: "' + y0 + " · " + meta.unitShort + '", source: "World Bank Open Data" },',
    '  { value: "' + fmtValue(prev, kind) + '", label: "' + points[4].label + " · " + meta.unitShort + '", source: "World Bank Open Data" },',
    '  { value: "' + fmtValue(last, kind) + '", label: "' + y5 + " · " + meta.unitShort + '", source: "World Bank Open Data" }',
    "]} />",
    "",
    "<Mark>Scope is six consecutive annual World Bank observations for " + countryName + ", " + y0 + " through " + y5 + ".</Mark> The latest value is " + fmtValue(last, kind) + " " + meta.unitLong + " in " + y5 + ", against " + fmtValue(first, kind) + " in " + y0 + ". <Mark>The highest reading is " + fmtValue(values[maxIndex], kind) + " in " + points[maxIndex].label + " and the lowest is " + fmtValue(values[minIndex], kind) + " in " + points[minIndex].label + ".</Mark> Source: " + sourceLink + ".",
    "",
    "## How did " + meta.lower + " in " + countryName + " change from " + y0 + " to " + y5 + "?",
    "",
    (delta === 0
      ? "It was unchanged at " + fmtValue(last, kind) + ". The reading before the latest was " + fmtValue(prev, kind) + " in " + points[4].label + "."
      : "It " + direction + " by " + fmtDelta(Math.abs(delta), kind) + " " + deltaUnit + ", from " + fmtValue(first, kind) + " to " + fmtValue(last, kind) + ". In relative terms that is " + withArticle(fmtPct(Math.abs(pct)) + "%") + " " + changeNoun + ". The reading before the latest was " + fmtValue(prev, kind) + " in " + points[4].label + "."),
    "",
    "## " + q2.heading,
    "",
    q2.answer,
    "",
    "## " + meta.leaveOut,
    "",
    meta.caveat + " The World Bank labels the indicator " + indicatorName + ".",
    "",
    "## Key observations",
    "",
    "| Period | Value | Unit | Status | Source |",
    "| --- | --- | --- | --- | --- |",
    ...tableRows,
    "",
    '<figure className="mt-8">',
    '  <Image src="/images/data-notes/' + slug + '-1.png" alt="Bar chart of ' + meta.lower + " in " + countryName + " for " + points.map((point) => point.label).join(", ") + ". The values are " + displayPoints.map((point) => point.display).join(", ") + '." width={1210} height={682} sizes="(max-width: 768px) 100vw, 760px" unoptimized className="h-auto w-full rounded-xl border border-border" />',
    '  <figcaption className="mt-2 text-[12.5px] leading-relaxed text-muted">' + meta.display + " in " + countryName + ", " + y0 + " to " + y5 + ". Values are REPORTED from World Bank Open Data. Retrieved " + RETRIEVED_AT + ".</figcaption>",
    "</figure>",
    "",
    "## What the figures show",
    "",
    "From first to latest, the series " + (delta >= 0 ? "increased" : "decreased") + " by " + fmtDelta(Math.abs(delta), kind) + " " + deltaUnit + ", a " + (delta >= 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pct)) + "%.",
    "",
    "From the previous observation to the latest, it " + (deltaPrev >= 0 ? "increased" : "decreased") + " by " + fmtDelta(Math.abs(deltaPrev), kind) + " " + deltaUnit + ", a " + (deltaPrev >= 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pctPrev)) + "%.",
    "",
    "The first-to-latest movement covers " + y0 + " through " + y5 + ", and the previous-to-latest movement covers " + points[4].label + " through " + y5 + ".",
    "",
    bodyPath,
    "",
    "The reported values say nothing about the cause.",
    "",
    "{/* related-note-cards:v1 */}",
    "",
    "## How to read this series",
    "",
    howToReadOpens[index % howToReadOpens.length](ctx),
    "",
    shareOrCountLine,
    "",
    "The first observation is " + fmtValue(first, kind) + " for " + y0 + ", the previous observation is " + fmtValue(prev, kind) + " for " + points[4].label + ", and the latest observation is " + fmtValue(last, kind) + " for " + y5 + ".",
    "",
    "The source response lists these six annual values under the indicator " + group.indicator + " for " + countryName + (countryName.endsWith(".") ? "" : "."),
    "",
    methodLine,
    "",
    scaleLine,
    "",
    "<Trap>",
    trapLine,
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
    inflationLine,
    "",
    definitionLine,
    "",
    "No observation is missing inside " + y0 + " to " + y5 + "; a gap would change the first, previous, and latest points.",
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
    "First to latest: " + fmtValue(last, kind) + " minus " + fmtValue(first, kind) + " equals " + fmtDelta(Math.abs(delta), kind) + " " + deltaUnit + ", " + withArticle(fmtPct(Math.abs(pct)) + "%") + " " + changeNoun + ".",
    "Previous to latest: " + fmtValue(last, kind) + " minus " + fmtValue(prev, kind) + " equals " + fmtDelta(Math.abs(deltaPrev), kind) + " " + deltaUnit + ", a " + fmtPct(Math.abs(pctPrev)) + "% " + noun(deltaPrev) + ".",
    "",
    "</details>",
    "",
    "| Comparison | Value | Period | Status |",
    "| --- | --- | --- | --- |",
    "| " + (delta >= 0 ? "Level increase" : "Level decrease") + " | " + fmtDelta(Math.abs(delta), kind) + " " + deltaUnit + " | first to latest | DERIVED |",
    "| " + (deltaPrev >= 0 ? "Level increase" : "Level decrease") + " | " + fmtDelta(Math.abs(deltaPrev), kind) + " " + deltaUnit + " | previous to latest | DERIVED |",
    "| Percentage change | " + fmtPct(Math.abs(pct)) + " percent | first to latest | DERIVED |",
    "| Percentage change | " + fmtPct(Math.abs(pctPrev)) + " percent | previous to latest | DERIVED |",
    "",
    "## What we did not verify",
    "",
    "- The World Bank methodology notes behind " + group.indicator + " were not reviewed in full.",
    "- No older revision history for these annual values was checked.",
    "- No comparison was made with a national statistical yearbook or another definition of " + meta.lower + ".",
    "- The graphic was generated from the same source values and was not independently re-rendered from a separate dataset.",
    "",
    "## Sources",
    "",
    "- " + sourceLink + ", retrieved " + RETRIEVED_AT + ".",
    "- Graphic generated from the same source values by scripts/build_business_note_graphics.py.",
    "",
  ];

  const content = lines.join("\n");
  if (content.includes("\u2014")) throw new Error("Em dash in " + slug);
  if (content.includes("\u2013")) throw new Error("En dash in " + slug);
  return {
    slug,
    title,
    meta_title: countryName + " " + meta.display + " " + headlineVerb + " " + fmtPct(Math.abs(pct)) + "% | Novandri",
    description: meta.display + " in " + countryName + ": " + fmtValue(first, kind) + " in " + y0 + " to " + fmtValue(last, kind) + " in " + y5 + " (" + meta.unitLong + "). Source: World Bank Open Data; retrieved " + RETRIEVED_AT + ".",
    date: RETRIEVED_AT,
    updated: RETRIEVED_AT,
    author: AUTHOR,
    domain: DOMAIN,
    domains: [DOMAIN],
    region: countryName,
    period: y0 + " to " + y5,
    tags: ["Data note", "World Bank Open Data", "Primary source"],
    source_title: "World Bank Open Data",
    source_url: url,
    source_label: SOURCE_LABEL,
    retrieved_at: RETRIEVED_AT,
    graphic: "/images/data-notes/" + slug + "-1.png",
    metric: meta.display,
    unit: meta.unitLong,
    display_unit: meta.unitLong,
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
    indicatorName,
  };
}

function rebuildWithRelated(record, related, relatedIndex) {
  const placeholder = "{/* related-note-cards:v1 */}";
  const descriptions = [
    "Read the same indicator for " + related.countryName + ".",
    "Another country reading of this indicator: " + related.countryName + ".",
    "Compare with " + related.countryName + ", same indicator.",
    "The same World Bank series for " + related.countryName + ".",
  ];
  const card = placeholder + "\n<RelatedNoteCard\n" +
    '  href="/data-analytics/notes/' + related.slug + '"\n' +
    '  title="' + related.title + '"\n' +
    '  description="' + descriptions[relatedIndex % descriptions.length] + '"\n' +
    '  sourceLabel="World Bank Open Data"\n' +
    "/>";
  return record.content.replace(placeholder, card);
}

async function main() {
  const series = await loadSeries();
  const archive = existingArchive();
  const usedTitles = new Set();

  const records = [];
  let index = 0;
  for (const group of SPEC) {
    const groupRecords = [];
    for (const country of group.countries) {
      const rows = series.get(group.indicator + "|" + country);
      if (!rows) throw new Error("Missing series " + group.indicator + " " + country);
      groupRecords.push(buildRecord(group, country, rows, archive, index += 1, usedTitles));
    }
    groupRecords.forEach((record, i) => {
      record.related = groupRecords[(i + 1) % groupRecords.length];
      record.relatedIndex = i;
    });
    records.push(...groupRecords);
  }

  for (const record of records) {
    const content = rebuildWithRelated(record, record.related, record.relatedIndex);
    writeFileSync(path.join(notesDir, record.slug + ".mdx"), content, "utf8");
  }

  const manifest = {
    batch: "2026-12-08-54",
    retrieved_at: RETRIEVED_AT,
    articles: records.map(({ content, countryName, indicatorName, related, relatedIndex, ...article }) => article),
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
      '    domain: "' + DOMAIN + '",\n' +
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

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
