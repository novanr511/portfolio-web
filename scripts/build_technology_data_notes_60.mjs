#!/usr/bin/env node
/**
 * Builds the Technology category expansion of the data-note archive from
 * World Bank Open Data. One indicator for one country per note, six
 * consecutive annual observations, every value taken from the API response.
 *
 * Output: docs/data-note-batch-2026-12-08-60.json,
 *         src/content/data-analytics/notes/<slug>.mdx for every article,
 *         and appended catalogue entries in src/lib/data-analytics.ts.
 *
 * Run: node scripts/build_technology_data_notes_60.mjs [cache.json]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const notesDir = path.join(root, "src", "content", "data-analytics", "notes");
const cataloguePath = path.join(root, "src", "lib", "data-analytics.ts");
const manifestName = "data-note-batch-2026-12-08-60.json";
const manifestPath = path.join(docsDir, manifestName);
const cachePath = process.argv[2] ?? path.join(process.env.TMPDIR ?? "/tmp", "wb-technology-60.json");
const RETRIEVED_AT = "2026-12-08";
const AUTHOR = "Rachmadwipa Novandri";
const SOURCE_LABEL = "World Bank Open Data";
const DOMAIN = "Technology";
const GRAPHICS_SCRIPT = "scripts/build_technology_note_graphics.py";

const SPEC = [
  { indicator: "GB.XPD.RSDV.GD.ZS", countries: ["ISR", "KOR", "SWE", "JPN", "DEU"] },
  { indicator: "SP.POP.SCIE.RD.P6", countries: ["KOR", "SWE", "DNK", "FIN", "SGP"] },
  { indicator: "IP.PAT.RESD", countries: ["JPN", "KOR", "CHN", "USA"] },
  { indicator: "IP.PAT.NRES", countries: ["USA", "CHN", "JPN", "MEX"] },
  { indicator: "IP.JRN.ARTC.SC", countries: ["USA", "CHN", "IND", "DEU"] },
  { indicator: "TX.VAL.TECH.CD", countries: ["CHN", "USA", "DEU", "SGP"] },
  { indicator: "TX.VAL.TECH.MF.ZS", countries: ["SGP", "KOR", "MYS", "PHL"] },
  { indicator: "TX.VAL.ICTG.ZS.UN", countries: ["CHN", "SGP", "HKG", "PHL"] },
  { indicator: "IT.NET.USER.ZS", countries: ["BRA", "IND", "IDN", "ZAF"] },
  { indicator: "IT.NET.BBND.P2", countries: ["KOR", "DNK", "FRA", "IND"] },
  { indicator: "IT.CEL.SETS.P2", countries: ["JPN", "BRA", "IDN", "ZAF"] },
  { indicator: "IT.NET.SECR.P6", countries: ["USA", "DNK", "NLD", "IND"] },
];

const META = {
  "GB.XPD.RSDV.GD.ZS": {
    display: "Research and Development Expenditure",
    lower: "research and development expenditure",
    unitLong: "percent of GDP",
    unitShort: "percent of GDP",
    deltaUnit: "percentage points",
    slug: "r-and-d-expenditure",
    kind: "percent",
    leaveOut: "What does the R&D expenditure share leave out?",
    caveat:
      "It is gross domestic expenditure on research and development as a share of GDP. It does not show who funds the work, how it splits between business, government and universities, what it produced, or how large the absolute budget is.",
    trap:
      "A higher share can come from a larger research budget or from a smaller GDP, and it says nothing about the quality or the output of the research.",
    inflation:
      "Both research spending and GDP are current-price values, so the ratio is not adjusted for inflation, although the ratio cancels part of the price level.",
    definition:
      "The share depends on what each country counts as research and development and on how GDP is measured.",
    scale:
      "A change of 0.1 percentage point can mean very different amounts of money in different economies.",
    readUnit: "Each value is research spending as a percent of GDP, not a currency amount and not a count of researchers.",
    indicatorLine: "The ratio compares an annual spending flow with an annual output flow, so it is a share rather than a level.",
  },
  "SP.POP.SCIE.RD.P6": {
    display: "Researchers in R&D",
    lower: "researchers in research and development",
    unitLong: "per million people",
    unitShort: "per million people",
    deltaUnit: "per million people",
    slug: "researchers-per-million",
    kind: "rate",
    leaveOut: "What does researchers per million people leave out?",
    caveat:
      "It counts researchers in research and development per million inhabitants. It does not show their funding, field, productivity, patents or publications, or how full-time equivalent the count is.",
    trap:
      "A higher number can reflect a small population as much as a large research workforce, and countries define who counts as a researcher differently.",
    inflation:
      "A headcount per population is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on how each country defines a researcher and on the population estimate in the denominator.",
    scale:
      "Per-million figures make countries of different sizes comparable, but they hide the absolute size of the workforce.",
    readUnit: "Each value is researchers per million people, not a count of researchers and not a share of GDP.",
    indicatorLine: "The unit already divides by population, so a change is not directly proportional to the number of researchers.",
  },
  "IP.PAT.RESD": {
    display: "Resident Patent Applications",
    lower: "resident patent applications",
    unitLong: "applications",
    unitShort: "applications",
    deltaUnit: "applications",
    slug: "resident-patent-applications",
    kind: "count",
    leaveOut: "What do resident patent applications leave out?",
    caveat:
      "It counts patent applications filed by residents. It does not show applications granted, their quality, the fields they cover, or whether they were later withdrawn.",
    trap:
      "Filing counts can rise with procedural changes, fee changes or strategic filing, not only with invention, and a resident application is not the same as a patent granted.",
    inflation:
      "A count is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on which office receives the application and on how residence is defined, including where a company files.",
    scale:
      "Comparing countries compares filings, not inventions per person or per researcher.",
    readUnit: "Each value is a count of applications, not a count of patents granted.",
    indicatorLine: "Applications are a flow over the year, and the same invention can be filed in several offices.",
  },
  "IP.PAT.NRES": {
    display: "Non-Resident Patent Applications",
    lower: "non-resident patent applications",
    unitLong: "applications",
    unitShort: "applications",
    deltaUnit: "applications",
    slug: "non-resident-patent-applications",
    kind: "count",
    leaveOut: "What do non-resident patent applications leave out?",
    caveat:
      "It counts patent applications filed by non-residents. It does not show grants, families of patents, the value of the technology, or where the underlying invention was made.",
    trap:
      "A high count can show that a country is an attractive market for foreign filers, not that it invents more, and office procedures and fees shape it.",
    inflation:
      "A count is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on which office receives the application and on how residence is defined for companies and individuals.",
    scale:
      "Comparing countries compares foreign filings in each office, not foreign inventions per person.",
    readUnit: "Each value is a count of applications filed by non-residents, not a count of patents granted or of foreign inventions.",
    indicatorLine: "Resident and non-resident applications are separate series, and the same patent family can appear in both across offices.",
  },
  "IP.JRN.ARTC.SC": {
    display: "Scientific and Technical Journal Articles",
    lower: "scientific and technical journal articles",
    unitLong: "articles",
    unitShort: "articles",
    deltaUnit: "articles",
    slug: "scientific-journal-articles",
    kind: "fractionCount",
    leaveOut: "What do journal article counts leave out?",
    caveat:
      "It counts scientific and technical journal articles attributed to a country. It does not show citations, quality, field mix, or readership, and the source reports fractional counts.",
    trap:
      "A higher count can reflect growth in publishing, more co-authorship, or more indexed journals, not only more research.",
    inflation:
      "A count is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on which journals are indexed and on how authors' countries are attributed.",
    scale:
      "Comparing totals compares output, not output per researcher or per person.",
    readUnit: "Each value is a count of articles, reported with decimals by the source, not a citation measure.",
    indicatorLine: "The source publishes fractional counts, so the six readings can include decimals.",
  },
  "TX.VAL.TECH.CD": {
    display: "High-Technology Exports",
    lower: "high-technology exports",
    unitLong: "current US$",
    unitShort: "current US$",
    deltaUnit: "current US$",
    slug: "high-technology-exports",
    kind: "usd",
    leaveOut: "What do high-technology exports leave out?",
    caveat:
      "It is the value of high-technology exports in current US dollars. It does not show which products they are, their sophistication, their domestic content, or the profits behind them.",
    trap:
      "A larger total can come from re-exports, assembly, or price changes, not only from domestic innovation, and the classification groups very different goods.",
    inflation:
      "Nominal dollars are not adjusted for inflation, so part of any change is a change in prices or in the exchange rate.",
    definition:
      "The classification depends on the product list each country uses and on customs recording.",
    scale:
      "Comparing totals compares export size across very different economies.",
    readUnit: "Each value is a flow of export value in current US$, not a share and not a count of products.",
    indicatorLine: "This is a gross export value, so it counts the full price of goods that may embed imported inputs.",
  },
  "TX.VAL.TECH.MF.ZS": {
    display: "High-Technology Exports Share",
    lower: "the high-technology export share",
    unitLong: "percent of manufactured exports",
    unitShort: "percent of manufactured exports",
    deltaUnit: "percentage points",
    slug: "high-technology-export-share",
    kind: "percent",
    leaveOut: "What does the high-technology export share leave out?",
    caveat:
      "It is high-technology exports as a share of manufactured exports. It does not show the total size of exports, the range of products, or whether the technology is domestic.",
    trap:
      "A higher share can come from a fall in other manufactured exports rather than a rise in high-technology ones.",
    inflation:
      "Both numerator and denominator are current US dollar values, so the ratio is not a volume measure, although the ratio cancels part of the price level.",
    definition:
      "The share depends on what is classified as high-technology and as manufactured.",
    scale:
      "A change in the share is not an equal percentage change in the value of high-technology exports.",
    readUnit: "Each value is a share in percent, not a currency amount.",
    indicatorLine: "The ratio compares one export category with the whole manufacturing basket.",
  },
  "TX.VAL.ICTG.ZS.UN": {
    display: "ICT Goods Exports Share",
    lower: "the ICT goods export share",
    unitLong: "percent of total exports",
    unitShort: "percent of total exports",
    deltaUnit: "percentage points",
    slug: "ict-goods-export-share",
    kind: "percent",
    leaveOut: "What does the ICT goods export share leave out?",
    caveat:
      "It is information and communication technology goods exports as a share of total goods exports. It does not cover ICT services, and it does not show domestic value added.",
    trap:
      "A higher share can reflect assembly and re-exports, and a fall can come from growth in other exports rather than a decline in ICT goods.",
    inflation:
      "Both parts are current US dollar values, so the ratio is not a volume measure.",
    definition:
      "The share depends on the ICT product list and on customs recording.",
    scale:
      "A change in the share is not an equal percentage change in ICT goods exports.",
    readUnit: "Each value is a share in percent, not a currency amount.",
    indicatorLine: "The denominator includes all goods exports, so the share moves with non-ICT exports too.",
  },
  "IT.NET.USER.ZS": {
    display: "Internet Users",
    lower: "internet users",
    unitLong: "percent of population",
    unitShort: "percent of population",
    deltaUnit: "percentage points",
    slug: "internet-users",
    kind: "percent",
    leaveOut: "What does the internet user share leave out?",
    caveat:
      "It is the share of people who used the internet in the last 12 months, estimated from surveys and subscription data. It does not show speed, price, quality, or what people use it for.",
    trap:
      "The estimates mix survey data with household and subscription models, so a rise can partly reflect a better estimate, not only new users.",
    inflation:
      "A share of population is not a money value, so inflation adjustment does not apply.",
    definition:
      "The estimate depends on the underlying surveys and on how the national statistical office defines use.",
    scale:
      "A change of 1 percentage point means very different numbers of people in different countries.",
    readUnit: "Each value is a share of population in percent, not a count of users.",
    indicatorLine: "The indicator is a modelled share, so it is an estimate rather than a direct count.",
  },
  "IT.NET.BBND.P2": {
    display: "Fixed Broadband Subscriptions",
    lower: "fixed broadband subscriptions",
    unitLong: "per 100 people",
    unitShort: "per 100 people",
    deltaUnit: "per 100 people",
    slug: "fixed-broadband-subscriptions",
    kind: "rate",
    leaveOut: "What do fixed broadband subscriptions leave out?",
    caveat:
      "It counts fixed broadband subscriptions per 100 inhabitants. It does not show speed, price, coverage, or how many people share one subscription.",
    trap:
      "Subscriptions are not people: one household subscription can serve several users, and the figure can rise with faster connections rather than more households.",
    inflation:
      "A subscription rate is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on what each country treats as a fixed broadband subscription and on population estimates.",
    scale:
      "Per-100 figures are comparable across country sizes but not across household sizes.",
    readUnit: "Each value is subscriptions per 100 people, not a share of households and not a count of users.",
    indicatorLine: "The series counts subscriptions, so it can exceed 100 if one person or household holds several.",
  },
  "IT.CEL.SETS.P2": {
    display: "Mobile Cellular Subscriptions",
    lower: "mobile cellular subscriptions",
    unitLong: "per 100 people",
    unitShort: "per 100 people",
    deltaUnit: "per 100 people",
    slug: "mobile-cellular-subscriptions",
    kind: "rate",
    leaveOut: "What do mobile cellular subscriptions leave out?",
    caveat:
      "It counts active mobile cellular subscriptions per 100 inhabitants. It does not show unique users, smartphone ownership, coverage, price, or data use.",
    trap:
      "Values above 100 are possible because one person can hold several SIM cards, so the figure is not the share of people with a phone.",
    inflation:
      "A subscription rate is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on how operators report subscriptions and on population estimates.",
    scale:
      "Per-100 figures are comparable across country sizes but say nothing about who holds the subscriptions.",
    readUnit: "Each value is subscriptions per 100 people, not a count of users.",
    indicatorLine: "The unit is subscriptions, not people, so a reading above 100 does not mean everyone is connected.",
  },
  "IT.NET.SECR.P6": {
    display: "Secure Internet Servers",
    lower: "secure internet servers",
    unitLong: "per million people",
    unitShort: "per million people",
    deltaUnit: "per million people",
    slug: "secure-internet-servers",
    kind: "rate",
    leaveOut: "What do secure internet servers leave out?",
    caveat:
      "It counts secure internet servers using public key infrastructure per million people. It does not show how many are used, by whom, for what, or how secure the overall system is.",
    trap:
      "A high number can reflect hosting infrastructure for foreign customers rather than local use, and server counts move with certificate and hosting practices.",
    inflation:
      "A server rate is not a money value, so inflation adjustment does not apply.",
    definition:
      "The count depends on the certificate and server data behind the indicator and on population estimates.",
    scale:
      "Normalising by population compares server density, not the absolute number of servers.",
    readUnit: "Each value is servers per million people, not a count of servers and not a measure of security outcomes.",
    indicatorLine: "The unit normalises by population, so it compares density rather than total capacity.",
  },
};

const round = (value, digits) => Number(value.toFixed(digits));
const withArticle = (text) => (/^8/.test(text) || /^1[18](\.|$)/.test(text) ? "an " : "a ") + text;
const fmtPct = (value) => Number(value).toFixed(2);
const noun = (delta) => (delta > 0.0005 ? "rise" : delta < -0.0005 ? "fall" : "change");
const verb = (delta) => (delta > 0.0005 ? "rose" : delta < -0.0005 ? "fell" : "was unchanged");

function fmtValue(value, kind) {
  if (kind === "usd" || kind === "count") return Math.round(value).toLocaleString("en-US");
  if (kind === "fractionCount") return value.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  if (kind === "rate") return value.toLocaleString("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  return Number(value).toFixed(3);
}

function fmtDelta(value, kind) {
  if (kind === "usd" || kind === "count") return Math.round(value).toLocaleString("en-US");
  if (kind === "fractionCount" || kind === "rate") return Math.abs(value).toLocaleString("en-US", { maximumFractionDigits: 2 });
  return Math.abs(value) < 1 ? String(round(value, 4)) : String(round(value, 3));
}

function latestSixConsecutive(rows) {
  const byYear = new Map();
  for (const row of rows) if (row.value !== null) byYear.set(Number(row.date), row);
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

async function fetchJson(url) {
  let lastError = "";
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response.json();
    } catch (error) {
      lastError = String(error);
    }
  }
  throw new Error("Could not fetch " + url + ": " + lastError);
}

async function loadSeries() {
  const selected = new Set(SPEC.flatMap((group) => group.countries));
  if (existsSync(cachePath)) {
    const cache = JSON.parse(readFileSync(cachePath, "utf8"));
    const map = new Map();
    for (const group of SPEC) {
      const rows = cache[group.indicator];
      if (Array.isArray(rows)) {
        map.set(group.indicator, rows.filter((row) => selected.has(row.countryiso3code)));
      }
    }
    if (map.size === SPEC.length) return map;
  }
  const countryJson = await fetchJson("https://api.worldbank.org/v2/country?format=json&per_page=400");
  const realCountries = new Set(
    (countryJson[1] ?? []).filter((country) => country.region.value !== "Aggregates").map((country) => country.id)
  );
  const map = new Map();
  for (const group of SPEC) {
    const url = "https://api.worldbank.org/v2/country/all/indicator/" + group.indicator + "?format=json&per_page=20000&date=2010:2025";
    const json = await fetchJson(url);
    const rows = (json[1] ?? []).filter((row) => selected.has(row.countryiso3code) && realCountries.has(row.countryiso3code));
    if (rows.length === 0) throw new Error("No observations for " + group.indicator);
    map.set(group.indicator, rows);
  }
  const cache = {};
  for (const [indicator, rows] of map) cache[indicator] = rows;
  writeFileSync(cachePath, JSON.stringify(cache), "utf8");
  return map;
}

function existingArchive() {
  const slugs = new Set();
  const titles = new Set();
  const pairs = new Set();

  const own = new Set();
  if (existsSync(manifestPath)) {
    const data = JSON.parse(readFileSync(manifestPath, "utf8"));
    for (const article of data.articles ?? []) own.add(article.slug);
  }

  const addPair = (url) => {
    const match = (url ?? "").match(/api\.worldbank\.org\/v2\/country\/([A-Z0-9]+)\/indicator\/([A-Z0-9.]+)/);
    if (match) pairs.add(match[2] + "|" + match[1]);
  };

  for (const name of readdirSync(docsDir).filter((file) => /^data-note-batch-.*\.json$/.test(file))) {
    if (name === manifestName) continue;
    const data = JSON.parse(readFileSync(path.join(docsDir, name), "utf8"));
    for (const article of data.articles ?? []) {
      slugs.add(article.slug);
      if (article.title) titles.add(article.title.toLowerCase());
      addPair(article.source_url);
    }
  }

  for (const name of readdirSync(notesDir).filter((file) => file.endsWith(".mdx"))) {
    const slug = name.replace(/\.mdx$/, "");
    if (own.has(slug)) continue;
    slugs.add(slug);
    const source = readFileSync(path.join(notesDir, name), "utf8");
    const front = source.match(/^---\n([\s\S]*?)\n---/);
    if (!front) continue;
    const title = front[1].match(/^title:\s*["']?(.*?)["']?\s*$/m);
    if (title) titles.add(title[1].trim().toLowerCase());
    const url = front[1].match(/^source_url:\s*["']?(.*?)["']?\s*$/m);
    if (url) addPair(url[1].trim());
  }
  return { slugs, titles, pairs };
}

const titlePatterns = [
  (m, c, y0, y5) => m.display + " in " + c + ", " + y0 + " to " + y5,
  (m, c) => c + " " + m.display + " Across Six Annual Readings",
  (m, c) => "How " + m.display + " Moved in " + c,
  (m, c) => c + " " + m.display + ": Six Annual Readings",
  (m, c) => "Six Years of " + m.display + " in " + c,
  (m, c) => "Tracking " + m.display + " in " + c,
  (m, c, y0, y5) => m.display + " in " + c + " from " + y0 + " to " + y5,
  (m, c, y0, y5) => c + " " + m.display + ", " + y0 + " to " + y5,
  (m, c, y0, y5) => m.display + " in " + c + ": " + y0 + " to " + y5,
  (m, c) => c + ": " + m.display + " Over Six Years",
  (m, c, y0, y5) => "What " + m.display + " Looked Like in " + c + ", " + y0 + " to " + y5,
  (m, c) => m.display + " for " + c + ": A Six-Year Window",
  (m, c) => "Reading " + m.display + " in " + c,
  (m, c, y0, y5) => c + " " + m.display + " in Six Consecutive Years, " + y0 + " to " + y5,
];

const leadOpens = [
  (x) => "In " + x.country + ", " + x.lower + " went from " + x.v0 + " " + x.unitLong + " in " + x.y0 + " to " + x.v5 + " in " + x.y5 + ", " + withArticle(x.pctAbs + "%") + " " + x.changeNoun + ".",
  (x) => "Across six annual readings, " + x.lower + " in " + x.country + " moved from " + x.v0 + " " + x.unitLong + " (" + x.y0 + ") to " + x.v5 + " (" + x.y5 + ").",
  (x) => "The latest reading for " + x.country + " is " + x.v5 + " " + x.unitLong + " in " + x.y5 + ", against " + x.v0 + " in " + x.y0 + ".",
  (x) => "For " + x.country + ", " + x.lower + " stood at " + x.v0 + " " + x.unitLong + " in " + x.y0 + " and " + x.v5 + " in " + x.y5 + ".",
  (x) => "The window from " + x.y0 + " to " + x.y5 + " holds six readings for " + x.country + ", starting at " + x.v0 + " " + x.unitLong + " and ending at " + x.v5 + ".",
  (x) => x.country + " ended the window at " + x.v5 + " " + x.unitLong + " in " + x.y5 + ", from " + x.v0 + " in " + x.y0 + ".",
  (x) => "Between " + x.y0 + " and " + x.y5 + ", " + x.country + " recorded " + x.lower + " moving from " + x.v0 + " " + x.unitLong + " to " + x.v5 + ".",
  (x) => x.country + " reported " + x.lower + " of " + x.v0 + " " + x.unitLong + " in " + x.y0 + " and " + x.v5 + " in " + x.y5 + ".",
  (x) => "Six consecutive annual values put " + x.lower + " in " + x.country + " at " + x.v0 + " " + x.unitLong + " for " + x.y0 + " and " + x.v5 + " for " + x.y5 + ".",
  (x) => "Over " + x.y0 + " to " + x.y5 + ", " + x.lower + " in " + x.country + " ran from " + x.v0 + " to " + x.v5 + " " + x.unitLong + ".",
];

const leadCloses = [
  (x) => "The source does not explain the movement in " + x.country + x.dot,
  (x) => "No cause for the path of " + x.lower + " is stated in the source.",
  (x) => "Nothing in the " + x.country + " series explains why it moved.",
  (x) => "The series gives no reason for the change in " + x.country + x.dot,
  (x) => "The figures for " + x.country + " are reported by the source, not estimated here.",
  (x) => "The indicator records annual levels for " + x.country + " only, with no stated driver.",
  (x) => "No driver is attached to the " + x.country + " readings.",
  (x) => "The source publishes the numbers without a reason for the " + x.country + " path.",
];

const howToReadOpens = [
  (x) => "This series is " + x.lower + " for " + x.country + ", reported in " + x.unitLong + " across annual observations from " + x.y0 + " to " + x.y5 + ".",
  (x) => x.display + " for " + x.country + " is reported in " + x.unitLong + ", with one value per year from " + x.y0 + " to " + x.y5 + ".",
  (x) => "The chart plots " + x.lower + " in " + x.country + " in " + x.unitLong + " between " + x.y0 + " and " + x.y5 + ".",
  (x) => "Read each bar as one calendar year of " + x.lower + " for " + x.country + ", measured in " + x.unitLong + ".",
  (x) => x.country + " appears here once per year, " + x.y0 + " through " + x.y5 + ", with " + x.lower + " in " + x.unitLong + ".",
  (x) => "The six values below are consecutive annual readings of " + x.lower + " for " + x.country + ", in " + x.unitLong + ".",
  (x) => "Each bar is one year of " + x.lower + " for " + x.country + ", in " + x.unitLong + ", from " + x.y0 + " to " + x.y5 + ".",
  (x) => "This is a six-point annual series of " + x.lower + " for " + x.country + ", measured in " + x.unitLong + ".",
  (x) => "One bar per year shows " + x.lower + " for " + x.country + ", in " + x.unitLong + ", " + x.y0 + " to " + x.y5 + ".",
  (x) => "The window for " + x.country + " runs " + x.y0 + " to " + x.y5 + ", with " + x.lower + " expressed in " + x.unitLong + ".",
];

function pathVariants(values, points, kind, country) {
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
  else if (maxIndex > 0) variants.push("The series peaks at " + fmtValue(values[maxIndex], kind) + " in " + points[maxIndex].label + " and ends at " + fmtValue(last, kind) + ".");
  else if (minIndex > 0) variants.push("The series bottoms at " + fmtValue(values[minIndex], kind) + " in " + points[minIndex].label + " and ends at " + fmtValue(last, kind) + ".");
  variants.push("For " + country + ", " + rises + " of the five year-on-year steps rise and " + falls + " fall.");
  variants.push("The highest value is " + fmtValue(values[maxIndex], kind) + " (" + points[maxIndex].label + ") and the lowest is " + fmtValue(values[minIndex], kind) + " (" + points[minIndex].label + ").");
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
  if (!values.every((value) => Number.isFinite(value))) throw new Error("Non-finite value in " + slug);
  if (first === 0 || prev === 0) throw new Error("Zero base in " + slug + "; pick another country");
  const delta = last - first;
  const deltaPrev = last - prev;
  const pct = (delta / Math.abs(first)) * 100;
  const pctPrev = (deltaPrev / Math.abs(prev)) * 100;
  const direction = verb(delta);
  const changeNoun = noun(delta);
  const headlineVerb = delta > 0.0005 ? "Rose" : delta < -0.0005 ? "Fell" : "Held";
  const amount = (value) => fmtDelta(value, kind) + " " + meta.deltaUnit;

  let title = "";
  for (let attempt = 0; attempt < titlePatterns.length; attempt += 1) {
    const candidate = titlePatterns[(index + attempt) % titlePatterns.length](meta, countryName, y0, y5);
    if (!archive.titles.has(candidate.toLowerCase()) && !usedTitles.has(candidate.toLowerCase())) {
      title = candidate;
      break;
    }
  }
  if (!title) throw new Error("No unused title pattern for " + slug);
  if (archive.slugs.has(slug)) throw new Error("Slug already exists: " + slug);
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
    dot: countryName.endsWith(".") ? "" : ".",
  };

  const pathAll = pathVariants(values, points, kind, countryName);
  const pathPick = pathAll[(index + Math.floor(index / 6)) % pathAll.length];
  const lead = leadOpens[index % leadOpens.length](ctx) + " " + pathPick + " " + leadCloses[(index * 3 + 2) % leadCloses.length](ctx);
  const steps = values.slice(1).map((value, i) => value - values[i]);
  const stepRises = steps.filter((step) => step > 0.0005).length;
  const stepFalls = steps.filter((step) => step < -0.0005).length;
  const bodyPath = "In " + countryName + ", " + stepRises + (stepRises === 1 ? " of the five year-on-year steps rises" : " of the five year-on-year steps rise") + " and " + stepFalls + (stepFalls === 1 ? " falls" : " fall") + ".";
  const laterYears = rows.filter((row) => row.value !== null).map((row) => Number(row.date)).filter((year) => year > Number(y5));
  const laterLine = laterYears.length
    ? "Later observations exist for this series, but they are not consecutive with the window, so the note keeps the latest six consecutive years."
    : "No later observation exists for this series in the retrieved range, so the window runs to the end of the available data.";

  const maxIndex = values.indexOf(Math.max(...values));
  const minIndex = values.indexOf(Math.min(...values));
  const q2 = (() => {
    if (maxIndex === minIndex) {
      return {
        heading: "Was the series flat?",
        answer: "Yes. All six readings are equal at " + fmtValue(last, kind) + " " + meta.unitLong + ".",
      };
    }
    if (maxIndex === 5) {
      return {
        heading: "Is the latest reading the highest in the window?",
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the highest of the six, " + amount(last - Math.min(...values)) + " above the lowest reading.",
      };
    }
    if (minIndex === 5) {
      return {
        heading: "Is the latest reading the lowest in the window?",
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the lowest of the six, " + amount(Math.max(...values) - last) + " below the highest reading.",
      };
    }
    if (maxIndex > 0 && minIndex > 0) {
      return {
        heading: "Where did the series peak?",
        answer: "The highest reading was " + fmtValue(values[maxIndex], kind) + " in " + points[maxIndex].label + ". The latest value, " + fmtValue(last, kind) + ", is " + amount(values[maxIndex] - last) + " below that peak.",
      };
    }
    return {
      heading: "Where was the low point?",
      answer: "The lowest reading was " + fmtValue(values[minIndex], kind) + " in " + points[minIndex].label + ". The latest value, " + fmtValue(last, kind) + ", is " + amount(last - values[minIndex]) + " above that low.",
    };
  })();

  const url = "https://api.worldbank.org/v2/country/" + country + "/indicator/" + group.indicator + "?format=json";
  const sourceLink = '<a href="' + url + '" rel="nofollow">World Bank Open Data</a>';
  const displayPoints = points.map((point) => ({ label: point.label, value: point.value, display: fmtValue(point.value, kind) + " " + meta.unitLong }));
  const tableRows = points.map((point) =>
    "| " + point.label + " | " + fmtValue(point.value, kind) + " " + meta.unitLong + " | " + meta.unitLong + " | REPORTED | " + sourceLink + " |"
  );

  const keyFigures = [
    '  { value: "' + fmtValue(first, kind) + '", label: "' + y0 + " · " + meta.unitShort + '", source: "World Bank Open Data" },',
    '  { value: "' + fmtValue(prev, kind) + '", label: "' + points[4].label + " · " + meta.unitShort + '", source: "World Bank Open Data" },',
    '  { value: "' + fmtValue(last, kind) + '", label: "' + y5 + " · " + meta.unitShort + '", source: "World Bank Open Data" }',
  ].join("\n");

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
    '  - "Technology"',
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
    keyFigures,
    "]} />",
    "",
    "<Mark>Scope is six consecutive annual World Bank observations for " + countryName + ", " + y0 + " through " + y5 + ".</Mark> The latest value is " + fmtValue(last, kind) + " " + meta.unitLong + " in " + y5 + ", against " + fmtValue(first, kind) + " in " + y0 + ". <Mark>The highest reading is " + fmtValue(values[maxIndex], kind) + " in " + points[maxIndex].label + " and the lowest is " + fmtValue(values[minIndex], kind) + " in " + points[minIndex].label + ".</Mark> Source: " + sourceLink + ".",
    "",
    "## How did " + meta.lower + " in " + countryName + " change from " + y0 + " to " + y5 + "?",
    "",
    (delta === 0
      ? "It was unchanged at " + fmtValue(last, kind) + ". The reading before the latest was " + fmtValue(prev, kind) + " in " + points[4].label + "."
      : "It " + direction + " by " + amount(Math.abs(delta)) + ", from " + fmtValue(first, kind) + " to " + fmtValue(last, kind) + ". In relative terms that is " + withArticle(fmtPct(Math.abs(pct)) + "%") + " " + changeNoun + ". The reading before the latest was " + fmtValue(prev, kind) + " in " + points[4].label + "."),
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
    delta === 0
      ? "From first to latest, the series was unchanged at " + fmtValue(last, kind) + "."
      : "From first to latest, the series " + (delta > 0 ? "increased" : "decreased") + " by " + amount(Math.abs(delta)) + ", a " + (delta > 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pct)) + "%.",
    "",
    deltaPrev === 0
      ? "From the previous observation to the latest, it was unchanged at " + fmtValue(last, kind) + "."
      : "From the previous observation to the latest, it " + (deltaPrev > 0 ? "increased" : "decreased") + " by " + amount(Math.abs(deltaPrev)) + ", a " + (deltaPrev > 0 ? "rise" : "decline") + " of " + fmtPct(Math.abs(pctPrev)) + "%.",
    "",
    "For " + countryName + ", the first-to-latest movement covers " + y0 + " through " + y5 + ", and the previous-to-latest movement covers " + points[4].label + " through " + y5 + ".",
    "",
    bodyPath,
    "",
    "The reported values for " + countryName + " say nothing about the cause.",
    "",
    "{/* related-note-cards:v1 */}",
    "",
    "## How to read this series",
    "",
    howToReadOpens[index % howToReadOpens.length](ctx),
    "",
    meta.readUnit,
    "",
    "The first observation is " + fmtValue(first, kind) + " for " + y0 + ", the previous observation is " + fmtValue(prev, kind) + " for " + points[4].label + ", and the latest observation is " + fmtValue(last, kind) + " for " + y5 + ".",
    "",
    "The source response lists these six annual values under the indicator " + group.indicator + " for " + countryName + (countryName.endsWith(".") ? "" : "."),
    "",
    "The API response does not document the underlying reporting source behind each country value; the indicator page carries that metadata.",
    "",
    meta.indicatorLine,
    "",
    "<Trap>",
    meta.trap,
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
    meta.inflation,
    "",
    meta.definition,
    "",
    laterLine,
    "",
    "## How the derived figures were calculated",
    "",
    "Absolute change equals latest value minus earlier value.",
    "",
    "Percentage change equals absolute change divided by the absolute value of the earlier value, multiplied by 100.",
    "",
    "Direction rows use Level increase, Level decrease or No change with the absolute magnitude.",
    "",
    "<details>",
    "<summary>Show the calculation</summary>",
    "",
    "Absolute change is latest value minus earlier value. Percentage change is that change divided by the absolute value of the earlier value, times 100.",
    "",
    "First to latest: " + fmtValue(last, kind) + " minus " + fmtValue(first, kind) + " equals " + amount(Math.abs(delta)) + ", " + withArticle(fmtPct(Math.abs(pct)) + "%") + " " + changeNoun + ".",
    "Previous to latest: " + fmtValue(last, kind) + " minus " + fmtValue(prev, kind) + " equals " + amount(Math.abs(deltaPrev)) + ", " + withArticle(fmtPct(Math.abs(pctPrev)) + "%") + " " + noun(deltaPrev) + ".",
    "",
    "</details>",
    "",
    "| Comparison | Value | Period | Status |",
    "| --- | --- | --- | --- |",
    "| " + (delta > 0 ? "Level increase" : delta < 0 ? "Level decrease" : "No change") + " | " + amount(Math.abs(delta)) + " | first to latest | DERIVED |",
    "| " + (deltaPrev > 0 ? "Level increase" : deltaPrev < 0 ? "Level decrease" : "No change") + " | " + amount(Math.abs(deltaPrev)) + " | previous to latest | DERIVED |",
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
    "- Graphic generated from the same source values by " + GRAPHICS_SCRIPT + ".",
    "",
  ];

  const content = lines.join("\n");
  if (content.includes("\u2014")) throw new Error("Em dash in " + slug);
  if (content.includes("\u2013")) throw new Error("En dash in " + slug);

  const record = {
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
    tags: ["Data note", "Technology", "World Bank Open Data", "Primary source"],
    source_title: "World Bank Open Data",
    source_url: url,
    source_label: SOURCE_LABEL,
    retrieved_at: RETRIEVED_AT,
    graphic: "/images/data-notes/" + slug + "-1.png",
    metric: meta.display,
    unit: meta.unitLong,
    display_unit: meta.unitLong,
    frequency: "annual",
    question: "How did " + meta.lower + " in " + countryName + " change from " + y0 + " to " + y5 + "?",
    points: displayPoints,
    derived: {
      change_first_last: kind === "percent" ? round(delta, 4) : kind === "rate" || kind === "fractionCount" ? round(delta, 2) : Math.round(delta),
      change_prev_last: kind === "percent" ? round(deltaPrev, 4) : kind === "rate" || kind === "fractionCount" ? round(deltaPrev, 2) : Math.round(deltaPrev),
      pct_first_last: round(pct, 2),
      pct_prev_last: round(pctPrev, 2),
    },
    structure: "level",
    content,
    countryName,
    indicatorName,
  };
  for (const field of ["title", "meta_title", "description", "question"]) {
    if (record[field].includes("\u2014") || record[field].includes("\u2013")) throw new Error("Dash in " + field + " of " + slug);
  }
  return record;
}

function rebuildWithRelated(record, related, relatedIndex) {
  const placeholder = "{/* related-note-cards:v1 */}";
  const dot = related.countryName.endsWith(".") ? "" : ".";
  const descriptions = [
    "Read the same indicator for " + related.countryName + dot,
    "Another country reading of this indicator: " + related.countryName + dot,
    "Compare with " + related.countryName + ", same indicator.",
    "The same World Bank series for " + related.countryName + dot,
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
    const rows = series.get(group.indicator);
    if (!rows) throw new Error("Missing series " + group.indicator);
    const groupRecords = [];
    for (const country of group.countries) {
      const countryRows = rows.filter((row) => row.countryiso3code === country);
      if (!countryRows.length) throw new Error("Missing series " + group.indicator + " " + country);
      groupRecords.push(buildRecord(group, country, countryRows, archive, index += 1, usedTitles));
    }
    groupRecords.forEach((record, i) => {
      record.related = groupRecords[(i + 1) % groupRecords.length];
      record.relatedIndex = i;
    });
    records.push(...groupRecords);
  }

  if (records.length < 48) throw new Error("Need at least 48 records, got " + records.length);

  for (const record of records) {
    const content = rebuildWithRelated(record, record.related, record.relatedIndex);
    writeFileSync(path.join(notesDir, record.slug + ".mdx"), content, "utf8");
  }

  const manifest = {
    batch: "2026-12-08-60",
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
      '    tags: ["Data note", "Technology", "World Bank Open Data", "Primary source"],\n' +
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
