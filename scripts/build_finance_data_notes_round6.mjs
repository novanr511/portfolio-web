#!/usr/bin/env node
/**
 * Builds the Finance category expansion of the data-note archive from
 * World Bank Open Data. Adapted from scripts/build_business_data_notes_round2.mjs.
 * One indicator for one country per note, six consecutive annual observations,
 * every value taken from the World Bank API response.
 *
 * Output: docs/data-note-batch-2026-12-08-56.json,
 *         src/content/data-analytics/notes/<slug>.mdx for every article,
 *         and appended catalogue entries in src/lib/data-analytics.ts.
 *
 * Run: node scripts/build_finance_data_notes_round6.mjs [cache.json]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const notesDir = path.join(root, "src", "content", "data-analytics", "notes");
const cataloguePath = path.join(root, "src", "lib", "data-analytics.ts");
const manifestName = "data-note-batch-2026-12-08-56.json";
const manifestPath = path.join(docsDir, manifestName);
const cachePath = process.argv[2] ?? path.join(process.env.TMPDIR ?? "/tmp", "wb-finance-tranche-56.json");
const RETRIEVED_AT = "2026-12-08";
const AUTHOR = "Rachmadwipa Novandri";
const SOURCE_LABEL = "World Bank Open Data";
const DOMAIN = "Finance";
const GRAPHICS_SCRIPT = "scripts/build_finance_note_graphics.py";

const SPEC = [
  { indicator: "FM.LBL.BMNY.GD.ZS", countries: ["IDN", "IND", "BRA", "MEX", "ZAF", "TUR", "PHL", "THA"] },
  { indicator: "FR.INR.RINR", countries: ["PHL", "THA", "MYS", "KEN", "COL"] },
  { indicator: "FR.INR.LEND", countries: ["IDN", "VNM", "BGD", "PER", "ROU"] },
  { indicator: "FR.INR.DPST", countries: ["BRA", "MEX", "ZAF", "KEN", "MAR"] },
  { indicator: "FR.INR.LNDP", countries: ["IDN", "THA", "NGA", "PAK", "MYS", "KEN"] },
  { indicator: "FR.INR.RISK", countries: ["BRA", "MEX", "ZAF"] },
  { indicator: "FB.BNK.CAPA.ZS", countries: ["IDN", "IND", "GBR", "JPN"] },
  { indicator: "FB.AST.NPER.ZS", countries: ["IDN", "IND", "BRA", "GRC"] },
  { indicator: "CM.MKT.TRAD.CD", countries: ["IDN", "IND", "KOR", "ZAF"] },
  { indicator: "CM.MKT.LCAP.CD", countries: ["IDN", "IND", "JPN", "MEX"] },
  { indicator: "FM.AST.PRVT.GD.ZS", countries: ["IDN", "BRA", "THA", "CHL"] },
];

const META = {
  "FM.LBL.BMNY.GD.ZS": {
    display: "Broad Money Share of GDP",
    lower: "broad money share of GDP",
    unitLong: "percent of GDP",
    unitShort: "percent of GDP",
    slug: "broad-money-gdp",
    kind: "percent",
    leaveOut: "What does the broad money share leave out?",
    caveat:
      "It measures broad money as a share of GDP. It does not show who holds the money, how fast it circulates, what backs it, or whether the credit behind it reached productive uses.",
    trap:
      "A higher money share is not automatically more liquidity for households: it can reflect deposits, currency, or other instruments counted in the aggregate.",
    inflation:
      "Both money and GDP are current-price values, so the ratio removes the price level only partially; it is not a volume measure.",
    definition:
      "The ratio depends on the national definition of broad money and on the size of GDP, so a change in GDP alone can move it.",
    scale:
      "A change in the share is not the same as an equal percentage change in the money stock, because GDP moves at the same time.",
    readUnit: "Each value is a share of GDP, not a count of people and not a currency amount.",
    indicatorLine: "Broad money is a stock of liquid instruments, so the share mixes a balance-sheet total with annual output.",
  },
  "FR.INR.RINR": {
    display: "Real Interest Rate",
    lower: "real interest rate",
    unitLong: "percent",
    unitShort: "percent",
    slug: "real-interest-rate",
    kind: "percent",
    leaveOut: "What does the real interest rate leave out?",
    caveat:
      "It is a single real rate as the source defines it, usually a lending rate adjusted for inflation. It does not show the rate borrowers actually pay across products, the maturity mix, or the inflation measure used.",
    trap:
      "A negative real rate means the nominal rate was below inflation over the period, not that every borrower paid a negative price on every loan.",
    inflation:
      "The source already adjusts for inflation, so this is a real rate; the adjustment depends on the inflation measure chosen by the source.",
    definition:
      "The value depends on both the nominal rate and the price index, so a change can come from either component.",
    scale:
      "A change in the real rate is not a change in the nominal rate, because the inflation adjustment can move independently.",
    readUnit: "Each value is a real interest rate in percent, already adjusted for inflation by the source.",
    indicatorLine: "A real rate combines a nominal rate with an inflation measure, so it inherits the choices behind both.",
  },
  "FR.INR.LEND": {
    display: "Lending Interest Rate",
    lower: "lending interest rate",
    unitLong: "percent",
    unitShort: "percent",
    slug: "lending-interest-rate",
    kind: "percent",
    leaveOut: "What does the lending rate leave out?",
    caveat:
      "It is the bank rate that usually meets short- and medium-term financing needs of the private sector. It does not show the rates charged to each borrower, fees, collateral requirements, or the volume of lending.",
    trap:
      "The published rate is a reference for private-sector lending, not the rate every borrower receives; creditworthiness and loan terms differ.",
    inflation:
      "The rate is nominal; subtracting inflation would require a matching price index that is not part of this series.",
    definition:
      "The rate depends on how the national source defines the reference lending rate, so levels are not directly comparable across countries.",
    scale:
      "A change in the rate is not an equal change in debt-service cost, because loan amounts, fees, and terms also matter.",
    readUnit: "Each value is a nominal interest rate in percent, not a currency amount.",
    indicatorLine: "The indicator is a reference rate, so it describes a posted price rather than the average cost of all credit.",
  },
  "FR.INR.DPST": {
    display: "Deposit Interest Rate",
    lower: "deposit interest rate",
    unitLong: "percent",
    unitShort: "percent",
    slug: "deposit-interest-rate",
    kind: "percent",
    leaveOut: "What does the deposit rate leave out?",
    caveat:
      "It is the rate paid on demand, time, or savings deposits as the national source reports it. It does not show the rate on every account, minimum balances, or how much deposit volume sits at each rate.",
    trap:
      "A higher average deposit rate does not necessarily mean a higher return for a given saver; account mix and fees matter.",
    inflation:
      "The rate is nominal; a real return would need an inflation measure that is not part of this series.",
    definition:
      "Terms and conditions differ by country, which limits cross-country comparability of the quoted rate.",
    scale:
      "A change in the rate is not an equal change in deposit income, which also depends on the balance.",
    readUnit: "Each value is a nominal interest rate in percent, not a currency amount.",
    indicatorLine: "The quoted rate is an average or representative rate, so it hides the menu of accounts behind it.",
  },
  "FR.INR.LNDP": {
    display: "Interest Rate Spread",
    lower: "interest rate spread",
    unitLong: "percent",
    unitShort: "percent",
    slug: "interest-rate-spread",
    kind: "percent",
    leaveOut: "What does the interest rate spread leave out?",
    caveat:
      "It is the lending rate minus the deposit rate, so it measures the posted margin between two reference rates. It does not show net interest margin after costs, credit losses, reserve requirements, or the spread paid by any single borrower.",
    trap:
      "A wider spread can reflect higher lending rates, lower deposit rates, or both; the indicator alone does not say which.",
    inflation:
      "Both components are nominal rates, so inflation affects the real value of the spread but is not subtracted here.",
    definition:
      "The spread inherits the definitions of the lending and deposit rates used by the national source.",
    scale:
      "A change in the spread is a change in the gap between two rates, not in either rate separately.",
    readUnit: "Each value is a difference between two interest rates, conventionally read in percentage points.",
    indicatorLine: "A spread is a derived price gap, so it can move when either underlying rate moves.",
  },
  "FR.INR.RISK": {
    display: "Risk Premium on Lending",
    lower: "risk premium on lending",
    unitLong: "percent",
    unitShort: "percent",
    slug: "risk-premium-lending",
    kind: "percent",
    leaveOut: "What does the risk premium leave out?",
    caveat:
      "It is the lending rate minus the treasury bill rate, a rough price of perceived risk in bank lending. It does not isolate credit risk from liquidity, term, or market conditions, and the treasury bill is not a perfect risk-free benchmark.",
    trap:
      "The premium is a gap between two rates, so a movement in the treasury bill rate can move it without any change in lending conditions.",
    inflation:
      "Both rates are nominal; the premium is a difference, so expected inflation cancels only if the same expectation sits in both rates.",
    definition:
      "The measure depends on the maturity and definition of the treasury bill used by the source.",
    scale:
      "A change in the premium is a change in the gap, not in the default rate or in actual losses.",
    readUnit: "Each value is a gap between the lending rate and a treasury bill rate, in percentage points.",
    indicatorLine: "The treasury bill benchmark carries its own risk and liquidity, so the gap is not pure credit risk.",
  },
  "FB.BNK.CAPA.ZS": {
    display: "Bank Capital to Assets Ratio",
    lower: "bank capital to assets ratio",
    unitLong: "percent",
    unitShort: "percent",
    slug: "bank-capital-assets",
    kind: "percent",
    leaveOut: "What does the bank capital ratio leave out?",
    caveat:
      "It is Tier 1 capital over total assets for deposit takers. It does not show risk-weighted capital, off-balance-sheet exposures, asset quality, or whether a bank can absorb a specific loss.",
    trap:
      "A higher ratio can come from more capital or from a smaller asset base, including deleveraging; the ratio alone does not say which.",
    inflation:
      "Both capital and assets are nominal balance-sheet values, so the ratio is not adjusted for inflation.",
    definition:
      "The ratio depends on the accounting and consolidation rules of the reporting banks.",
    scale:
      "A change in the ratio is a change in a buffer, not an equal percentage change in capital.",
    readUnit: "Each value is a capital ratio in percent, not a currency amount.",
    indicatorLine: "The simple leverage ratio ignores risk weights, which is why regulators also track risk-based measures.",
  },
  "FB.AST.NPER.ZS": {
    display: "Bank NPL Ratio",
    lower: "bank nonperforming loan ratio",
    unitLong: "percent",
    unitShort: "percent",
    slug: "bank-npl-ratio",
    kind: "percent",
    leaveOut: "What does the NPL ratio leave out?",
    caveat:
      "It is nonperforming loans over total gross loans for deposit takers. It does not show provisions, collateral, write-offs, restructured loans, or which borrowers are behind them.",
    trap:
      "A falling ratio can come from repayments, write-offs, or loan growth, not only from improving credit quality.",
    inflation:
      "The ratio compares two nominal loan amounts, so inflation adjustment matters less than the definition of nonperforming.",
    definition:
      "The definition of nonperforming and the loan base follow the reporting source.",
    scale:
      "A change in the ratio is not an equal percentage change in bad loans, because the loan base moves too.",
    readUnit: "Each value is a loan-quality ratio in percent, not a count of loans or a currency amount.",
    indicatorLine: "A ratio can improve through write-offs, so the level is not a full measure of credit losses.",
  },
  "CM.MKT.TRAD.CD": {
    display: "Stocks Traded Value",
    lower: "stocks traded value",
    unitLong: "current US$",
    unitShort: "current US$",
    slug: "stocks-traded-value",
    kind: "usd",
    leaveOut: "What does the traded value leave out?",
    caveat:
      "It is the total value of shares traded, single counted, in current US dollars. It does not show turnover relative to market size, the direction of prices, who traded, or which shares are included.",
    trap:
      "A larger traded value is not a higher return; it is activity, and exchange-rate conversion to US dollars also moves it.",
    inflation:
      "The values are in current US dollars, so they are not adjusted for inflation, and a US dollar figure mixes local price changes with exchange-rate effects.",
    definition:
      "The value depends on the exchange and on how the national source counts trades and foreign shares.",
    scale:
      "A change in traded value is not an equal change in prices; price and volume both contribute.",
    readUnit: "Each value is a current US dollar amount, not a share and not a count.",
    indicatorLine: "Traded value is a flow over the year, unlike market capitalization, which is a stock at a point in time.",
  },
  "CM.MKT.LCAP.CD": {
    display: "Market Capitalization",
    lower: "market capitalization",
    unitLong: "current US$",
    unitShort: "current US$",
    slug: "market-capitalization",
    kind: "usd",
    leaveOut: "What does market capitalization leave out?",
    caveat:
      "It is the share price times shares outstanding for listed domestic companies, in current US dollars. It does not cover unlisted firms, and it says nothing about earnings, valuation multiples, or liquidity.",
    trap:
      "A rising market value can reflect prices, new listings, or exchange-rate conversion; it is not the same as new investment.",
    inflation:
      "The series is in current US dollars, so it is not inflation adjusted, and the US dollar conversion adds exchange-rate movement.",
    definition:
      "Coverage of listed domestic companies and exchange rules differ by country.",
    scale:
      "A change in market value is not an equal change in the underlying index, because composition can change too.",
    readUnit: "Each value is a current US dollar stock measure, not a flow of investment.",
    indicatorLine: "Market capitalization values the equity that is listed, so it omits the rest of the corporate sector.",
  },
  "FM.AST.PRVT.GD.ZS": {
    display: "Private Sector Credit Share of GDP",
    lower: "private sector credit share",
    unitLong: "percent of GDP",
    unitShort: "percent of GDP",
    slug: "private-sector-credit",
    kind: "percent",
    leaveOut: "What does private sector credit leave out?",
    caveat:
      "It measures financial resources provided to the private sector by the monetary sector as a share of GDP, including loans and some securities. It does not show who received the credit, at what price, for what purpose, or whether it was repaid.",
    trap:
      "A higher credit share can reflect more borrowing, slower GDP growth, or both; it is not a measure of financial inclusion.",
    inflation:
      "Both credit and GDP are current-price values, so the ratio is not a volume measure and inflation affects the numerator and denominator differently.",
    definition:
      "The ratio depends on what the source counts as private-sector credit and on the size of GDP.",
    scale:
      "A change in the share is not an equal percentage change in the credit stock, because GDP moves as well.",
    readUnit: "Each value is a share of GDP, not a count of borrowers and not a currency amount.",
    indicatorLine: "Credit to the private sector is a stock, while GDP is an annual flow, so the ratio is a mix of the two.",
  },
};

const round = (value, digits) => Number(value.toFixed(digits));
const withArticle = (text) => (/^(8|11|18)/.test(text) ? "an " : "a ") + text;
const fmtPct = (value) => Number(value).toFixed(2);
const noun = (delta) => (delta > 0.0005 ? "rise" : delta < -0.0005 ? "fall" : "change");
const verb = (delta) => (delta > 0.0005 ? "rose" : delta < -0.0005 ? "fell" : "was unchanged");

function fmtValue(value, kind) {
  if (kind === "usd") return Math.round(value).toLocaleString("en-US");
  return Number(value).toFixed(3);
}

function fmtDelta(value, kind) {
  if (kind === "usd") return Math.round(value).toLocaleString("en-US");
  return Math.abs(value) < 1 ? String(round(value, 4)) : String(round(value, 3));
}

function compact(value) {
  const magnitude = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (magnitude >= 1e12) return sign + (magnitude / 1e12).toFixed(2) + " trillion";
  if (magnitude >= 1e9) return sign + (magnitude / 1e9).toFixed(1) + " billion";
  if (magnitude >= 1e6) return sign + (magnitude / 1e6).toFixed(1) + " million";
  return sign + magnitude.toLocaleString("en-US", { maximumFractionDigits: 0 });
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
  const map = new Map();
  for (const group of SPEC) {
    const url = "https://api.worldbank.org/v2/country/all/indicator/" + group.indicator + "?format=json&per_page=20000&date=2010:2025";
    let rows = null;
    let lastError = "";
    for (let attempt = 0; attempt < 4 && rows === null; attempt += 1) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("HTTP " + response.status);
        const json = await response.json();
        const all = json[1] ?? [];
        rows = all.filter((row) => selected.has(row.countryiso3code));
        if (rows.length === 0) throw new Error("no observations");
      } catch (error) {
        lastError = String(error);
      }
    }
    if (!rows) throw new Error("Could not fetch " + group.indicator + ": " + lastError);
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
  (x) => "The source does not explain the movement in " + x.country + ".",
  (x) => "No cause for the path of " + x.lower + " is stated in the source.",
  (x) => "Nothing in the " + x.country + " series explains why it moved.",
  (x) => "The series gives no reason for the change in " + x.country + ".",
  (x) => "The figures are reported by the source, not estimated here.",
  (x) => "The indicator records annual levels only, with no stated driver.",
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

function pathVariants(values, points, kind) {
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
  variants.push(rises + " of the five year-on-year steps rise and " + falls + " fall.");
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
  const deltaUnit = kind === "usd" ? "current US$" : "percentage points";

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

  const pathAll = pathVariants(values, points, kind);
  const pathPick = pathAll[(index + Math.floor(index / 6)) % pathAll.length];
  const lead = leadOpens[index % leadOpens.length](ctx) + " " + pathPick + " " + leadCloses[(index * 3 + 2) % leadCloses.length](ctx);
  const steps = values.slice(1).map((value, i) => value - values[i]);
  const stepRises = steps.filter((step) => step > 0.0005).length;
  const stepFalls = steps.filter((step) => step < -0.0005).length;
  const bodyPath = "Across the five year-on-year comparisons, " + stepRises + (stepRises === 1 ? " step rises" : " steps rise") + " and " + stepFalls + (stepFalls === 1 ? " step falls" : " steps fall") + ".";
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
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the highest of the six, " + fmtDelta(last - Math.min(...values), kind) + " " + deltaUnit + " above the lowest reading.",
      };
    }
    if (minIndex === 5) {
      return {
        heading: "Is the latest reading the lowest in the window?",
        answer: "Yes. The " + y5 + " value of " + fmtValue(last, kind) + " is the lowest of the six, " + fmtDelta(Math.max(...values) - last, kind) + " " + deltaUnit + " below the highest reading.",
      };
    }
    if (maxIndex > 0 && minIndex > 0) {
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
    "Direction rows use Level increase or Level decrease with the absolute magnitude.",
    "",
    "<details>",
    "<summary>Show the calculation</summary>",
    "",
    "Absolute change is latest value minus earlier value. Percentage change is that change divided by the absolute value of the earlier value, times 100.",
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
    question: "How did " + meta.lower + " in " + countryName + " change from " + y0 + " to " + y5 + "?",
    points: displayPoints,
    derived: {
      change_first_last: kind === "usd" ? Math.round(delta) : round(delta, 4),
      change_prev_last: kind === "usd" ? Math.round(deltaPrev) : round(deltaPrev, 4),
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

  if (records.length < 52) throw new Error("Need at least 52 records, got " + records.length);

  for (const record of records) {
    const content = rebuildWithRelated(record, record.related, record.relatedIndex);
    writeFileSync(path.join(notesDir, record.slug + ".mdx"), content, "utf8");
  }

  const manifest = {
    batch: "2026-12-08-56",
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
