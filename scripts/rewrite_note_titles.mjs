#!/usr/bin/env node
/** Generate fact-checked, varied SERP titles without changing editorial titles or slugs. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const notesDir = join(root, "src/content/data-analytics/notes");
const docsDir = join(root, "docs");
const dry = process.argv.includes("--dry");
const list = process.argv.includes("--list");
const listFileArg = process.argv.find((argument) => argument.startsWith("--list-file="));
const listFile = listFileArg ? listFileArg.slice("--list-file=".length) : "";
const manifestBySlug = new Map();
for (const file of readdirSync(docsDir).filter((name) => /^data-note-batch-.*\.json$/.test(name)).sort()) {
  const batch = JSON.parse(readFileSync(join(docsDir, file), "utf8"));
  for (const article of batch.articles) manifestBySlug.set(article.slug, article);
}

const METRIC_LABEL = new Map(Object.entries({
  "GDP per capita": "GDP per capita", "Indonesia GDP per Capita": "GDP per capita",
  "Population": "Population", "Germany Population": "Population",
  "Imports": "Imports", "Exports": "Exports",
  "United States Goods and Services Exports": "Exports",
  "Exports of goods and services (current US$)": "Exports",
  "Household consumption expenditure": "Consumption",
  "Household consumption per capita": "Consumption per capita",
  "Life expectancy": "Life expectancy", "Life expectancy at birth": "Life expectancy",
  "Life expectancy at birth, total (years)": "Life expectancy",
  "Japan Life Expectancy at Birth": "Life expectancy",
  "DPT immunization coverage": "DPT immunization",
  "GDP": "GDP", "GDP (current US$)": "GDP", "Gross domestic product": "GDP",
  "US Real GDP Growth Rate": "Real GDP growth rate",
  "Extreme poverty": "Extreme poverty",
  "Poverty headcount ratio at 3.00 dollars a day": "Extreme poverty",
  "Current health expenditure": "Health spending",
  "Indonesia Current Health Expenditure as Share of GDP": "Health spending",
  "Consumer price index": "CPI", "Consumer price index, all items": "CPI",
  "US All-Items CPI": "CPI", "Consumer price inflation": "Inflation",
  "Hospital beds": "Hospital beds", "Maternal mortality ratio": "Maternal mortality",
  "Electricity access": "Electricity access",
  "Renewable electricity output": "Renewable electricity",
  "Electric power consumption per capita": "Power use per capita",
  "Energy use per capita": "Energy use per capita",
  "New business density": "Business density",
  "Labor force participation": "Labor participation",
  "Unemployment rate": "Unemployment", "Germany Unemployment Rate": "Unemployment",
  "France Unemployment Rate": "Unemployment", "US Unemployment Rate": "Unemployment",
  "Indonesia Unemployment Rate": "Unemployment",
  "Unemployment, total (% of total labor force) (modeled ILO estimate)": "Unemployment",
  "Fertility rate": "Fertility", "Population aged 65 and above": "Population age 65+",
  "Urban population share": "Urban population",
  "Research and development expense": "R&D spending", "Cisco R&D Expense": "R&D spending",
  "Selling and marketing expense": "Marketing spend",
  "Selling, general and administrative expense": "SG&A expense",
  "Brazil Education Spending as Share of GDP": "Education spending",
  "Indonesia Government Expense as Share of GDP": "Government spending",
  "Germany Tax Revenue as Share of GDP": "Tax revenue",
  "Indonesia Tax Revenue as Share of GDP": "Tax revenue",
  "Tax revenue (% of GDP)": "Tax revenue",
  "United States Military Expenditure as Share of GDP": "Military spending",
  "BI-Rate": "BI rate", "EUR per USD": "EUR/USD", "US Dollars per Euro": "USD/EUR",
  "Brazilian Real per US Dollar": "BRL/USD", "Chinese Yuan per US Dollar": "CNY/USD",
  "Indian Rupee per US Dollar": "INR/USD", "US Dollar per British Pound": "USD/GBP",
  "Brent spot price": "Brent crude", "Brent Crude Oil Spot Price": "Brent crude",
  "WTI Crude Oil Spot Price": "WTI crude",
  "10-year Treasury yield": "10Y Treasury yield", "US One-Year Treasury Yield": "1Y Treasury yield",
  "US Two-Year Treasury Yield": "2Y Treasury yield", "US Five-Year Treasury Yield": "5Y Treasury yield",
  "US Thirty-Year Treasury Yield": "30Y Treasury yield",
  "US 10-Year minus 2-Year Yield": "10Y–2Y yield spread",
  "Average interest rate on Treasury Notes": "Treasury note rate",
  "US Federal Funds Rate": "Fed funds rate", "US Effective Federal Funds Rate": "Fed funds rate",
  "US Core CPI": "Core CPI", "US Case-Shiller Home Price Index": "Home prices",
  "US Corporate AAA OAS": "AAA corporate spread", "US High Yield OAS": "High-yield spread",
  "US Commercial Bank Business Loans": "Business loans",
  "US Consumer Credit Delinquency": "Credit delinquency",
  "US Total Consumer Credit": "Consumer credit",
  "US Housing Starts": "Housing starts", "US Building Permits": "Building permits",
  "US Industrial Production": "Industrial production",
  "US Industrial Production, Manufacturing": "Manufacturing output",
  "US Initial Jobless Claims": "Initial jobless claims",
  "US Total Payroll Employment": "Payroll employment",
  "US M1 Money Supply": "M1 money supply", "US M1 Velocity": "M1 velocity",
  "US M2 Money Supply": "M2 money supply", "US M2 Velocity": "M2 velocity",
  "US Inflation Expectations": "Inflation expectations",
  "US 10-Year Breakeven Inflation": "Breakeven inflation",
  "US Producer Price Index, All Commodities": "PPI",
  "US Producer Price Index, Metals": "Metals PPI",
  "Nasdaq Composite Index": "Nasdaq", "S&P 500 Index": "S&P 500",
  "US Consumer Sentiment": "Consumer sentiment",
  "Federal Reserve Total Assets": "Fed assets",
  "Germany General Government Gross Debt": "Government debt",
  "US Federal Debt Outstanding": "Federal debt",
}));

function shortRegion(region) {
  if (region === "United States") return "US";
  if (region === "United Kingdom") return "UK";
  if (region === "Korea, Rep.") return "South Korea";
  if (region === "Egypt, Arab Rep.") return "Egypt";
  if (!region || region === "Global") return "";
  return region;
}
function shortMetric(metric, fallbackTitle) {
  if (METRIC_LABEL.has(metric)) return headlineCase(METRIC_LABEL.get(metric));
  return headlineCase(String(fallbackTitle || metric || "Data series")
    .replace(/\b(Latest|Latest Four|Latest Observations|Observations|Across|the|in|as Share of Revenue|FY\d{4})\b/gi, " ")
    .replace(/[^A-Za-z0-9+&/–-]+/g, " ")
    .trim().split(/\s+/).slice(0, 3).join(" "));
}
function headlineCase(value) {
  return value.split(" ").map((word) => /^[A-Z0-9&/-]+$/.test(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
function hashSlug(slug) {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}
function pick(slug, values, salt = 0) {
  return values[(hashSlug(slug) + salt) % values.length];
}
function fmtPct(value) {
  const magnitude = Math.abs(Number(value) || 0);
  if (magnitude === 0) return "0";
  if (magnitude >= 10) return String(Math.round(magnitude));
  if (magnitude >= 1) return magnitude.toFixed(1).replace(/\.0$/, "");
  return magnitude.toFixed(2).replace(/0$/, "").replace(/\.$/, "");
}
function fmtLevel(value, unit) {
  const number = Number(value);
  const precision = /index|years?/i.test(String(unit)) ? 1 : 1;
  const formatted = new Intl.NumberFormat("en-US", { maximumFractionDigits: precision, minimumFractionDigits: 0 }).format(number);
  if (/index points?|\bindex\b/i.test(String(unit))) return { value: formatted, unit: "Points" };
  if (/^years?$/i.test(String(unit))) return { value: formatted, unit: "Years" };
  if (/per 100,000 live births/i.test(String(unit))) return { value: formatted, unit: "per 100k births" };
  if (/percent|%/i.test(String(unit))) return { value: formatted + "%", unit: "" };
  if (/usd per barrel/i.test(String(unit))) return { value: "$" + formatted, unit: "per barrel" };
  if (/usd billion|billion usd/i.test(String(unit))) return { value: "$" + formatted + "B", unit: "" };
  return { value: formatted, unit: String(unit || "") };
}
function periodParts(period) {
  const value = String(period || "");
  let match = value.match(/^(\d{4}) to (\d{4})$/);
  if (match) return { start: match[1], end: match[2], label: "(" + match[1] + "–" + match[2] + ")" };
  match = value.match(/^FY(\d{4}) to FY(\d{4})$/);
  if (match) return { start: "FY" + match[1], end: "FY" + match[2], label: "(FY" + match[1] + "–FY" + match[2] + ")" };
  return { start: "", end: "", label: "" };
}
function bodyPct(source) {
  const start = source.indexOf("## What the figures show");
  if (start < 0) return null;
  const section = source.slice(start);
  const match = section.match(/\b(increase|rise|growth|decline|decrease|drop) of ([0-9]+(?:\.[0-9]+)?) percent/i)
    || section.match(/\b(increased|rose|grew|declined|decreased|dropped|fell)\b[^.]{0,120}?([0-9]+(?:\.[0-9]+)?) percent/i)
    || section.match(/([0-9]+(?:\.[0-9]+)?) percent (?:change|decline|rise|increase)/i);
  if (!match) return null;
  const number = Number(match[2] || match[1]);
  const context = section.slice(Math.max(0, match.index - 35), match.index + match[0].length).toLowerCase();
  return /declin|decreas|drop|fell/.test(context) && !/increas|rose|grew|growth/.test(context) ? -number : number;
}
function pctChange(article, note) {
  const raw = article?.derived?.pct_first_last;
  if (raw !== null && raw !== undefined && raw !== "" && Number.isFinite(Number(raw))) return Number(raw);
  const expenseGrowth = article?.derived?.expense_growth;
  if (expenseGrowth !== null && expenseGrowth !== undefined && Number.isFinite(Number(expenseGrowth))) return Number(expenseGrowth);
  if (!article?.derived) return bodyPct(note.source);
  return null;
}
function pointsOf(article) {
  if (Array.isArray(article?.points)) return article.points;
  if (Array.isArray(article?.years)) return article.years.map((year) => ({ label: year.label || year.year, value: year.value }));
  return [];
}
function levelDecision(article, note, pct) {
  const points = pointsOf(article);
  const first = Number(points[0]?.value);
  const last = Number(points.at(-1)?.value);
  const metric = String(article?.metric || note.data.metric || "");
  const unit = String(article?.unit || note.data.unit || "");
  const period = periodParts(note.data.period);
  if (Number.isFinite(last) && pct === null) return "level-no-relative-change";
  if (Number.isFinite(last) && pct === 0) return "level-unchanged";
  if (Number.isFinite(first) && Number.isFinite(last) && first >= 0 && last < 0 && /inflation/i.test(metric)) return "level-zero-crossing";
  if (Number.isFinite(first) && Number.isFinite(last) && /life expectancy/i.test(metric) && /^years?$/i.test(unit) && Math.abs(pct || 0) < 1) return "level-life-expectancy";
  if (Number.isFinite(first) && Number.isFinite(last) && /consumer price index/i.test(metric) && /index points?/i.test(unit) && period.start && period.end && Number(period.end.replace(/^FY/, "")) - Number(period.start.replace(/^FY/, "")) >= 6 && Math.abs(pct || 0) <= 25) return "level-cpi-index";
  return "change";
}
function subjectFor(note, article) {
  const slug = note.slug;
  const region = shortRegion(article?.region || note.data.region || "");
  const rawMetric = article?.metric || note.data.metric || "";
  let metric = shortMetric(rawMetric, note.data.title);
  if (article?.company) {
    if (/selling and marketing expense/i.test(rawMetric)) metric = "Marketing spend";
    else if (/selling, general and administrative expense/i.test(rawMetric)) metric = "SG&A expense";
    return article.company + " " + metric;
  }
  if (slug === "apple-marketing-spend-fy2026") return "Apple Marketing Spend";
  if (region === "US" && metric.startsWith("US ")) metric = metric.slice(3);
  return [region, metric].filter(Boolean).join(" ") || "Data series";
}
function fitTitle(candidates, subject, value, direction, period, slug, isLevel = false) {
  const brand = " | Novandri";
  const fitting = candidates.find((candidate) => (candidate + brand).length <= 55 && /\d/.test(candidate));
  if (fitting) return fitting + brand;
  if (isLevel) {
    const levelVerb = direction > 0 ? "Rose to" : direction < 0 ? "Fell to" : "Stayed at";
    const levelFallbacks = [subject + " " + levelVerb + " " + value, subject + ": " + value];
    const levelFallback = levelFallbacks.find((candidate) => (candidate + brand).length <= 55);
    if (levelFallback) return levelFallback + brand;
  }
  const sign = direction > 0 ? "Up" : direction < 0 ? "Down" : "At";
  const compact = [
    subject + " " + (direction > 0 ? "Rose" : direction < 0 ? "Fell" : "Held at") + " " + value,
    subject + ": " + sign + " " + value,
  ];
  const words = subject.split(" ");
  const compactSubject = words.length > 3 ? words[0] + " " + words.slice(-2).join(" ") : subject;
  compact.push(compactSubject + ": " + sign + " " + value, compactSubject + " " + value);
  const result = compact.find((candidate) => (candidate + brand).length <= 55);
  if (result) return result + brand;
  throw new Error("Unable to fit factual title for " + slug + " (" + subject + ")");
}
function buildTitle(note) {
  const article = manifestBySlug.get(note.slug) || {};
  const subject = subjectFor(note, article);
  const period = periodParts(note.data.period);
  const points = pointsOf(article);
  const last = Number(points.at(-1)?.value);
  const pct = pctChange(article, note);
  const mode = levelDecision(article, note, pct);
  if (mode !== "change") {
    if (!Number.isFinite(last)) throw new Error("No latest value for level title: " + note.slug);
    const unit = article.unit || note.data.unit || "";
    const formatted = fmtLevel(last, unit);
    const firstValue = Number(points[0]?.value);
    const direction = Number.isFinite(firstValue) ? Math.sign(last - firstValue) : Math.sign(pct || 0);
    if (mode === "level-unchanged" && /Maternal Mortality$/i.test(subject)) {
      return fitTitle([subject + ": " + formatted.value + "/100k births"], subject, formatted.value + " per 100k births", direction, period, note.slug, true);
    }
    let phrase;
    if (mode === "level-zero-crossing" && last < 0) phrase = "Ended at";
    else if (direction > 0) phrase = pick(note.slug, ["Climbed to", "Rose to", "Reached"], 2);
    else if (direction < 0) phrase = pick(note.slug, ["Fell to", "Dropped to", "Ended at"], 2);
    else phrase = pick(note.slug, ["Remained at", "Stayed at", "Held at"], 3);
    const value = formatted.value + (formatted.unit ? " " + formatted.unit : "");
    const candidate = phrase ? subject + " " + phrase + " " + value : subject + ": " + value;
    return fitTitle([candidate], subject, value, direction, period, note.slug, true);
  }
  if (pct === null || !Number.isFinite(pct)) throw new Error("No validated change figure for " + note.slug);
  const positive = pct > 0;
  const magnitude = Math.abs(pct);
  const rateLike = /consumer price|inflation|unemployment|life expectancy|mortality|immunization|electricity access|yield|rate/i.test(String(article.metric || note.data.metric || ""));
  const growthLike = /GDP|population|exports|imports|consumption|expense|spending|debt/i.test(String(article.metric || note.data.metric || ""));
  const verbs = positive
    ? (magnitude >= 100 ? ["Surged", "Jumped", "Rose"] : rateLike ? ["Rose", "Climbed", "Increased"] : growthLike ? ["Grew", "Rose", "Increased", "Climbed"] : ["Rose", "Climbed", "Increased", "Gained"])
    : (magnitude >= 100 ? ["Dropped", "Fell", "Declined"] : ["Fell", "Slipped", "Declined", "Dropped"]);
  const verb = pick(note.slug, verbs);
  const amount = fmtPct(pct) + "%";
  const phrase = positive ? "Up" : "Down";
  const range = period.label;
  const plainRange = period.start && period.end ? period.start + "–" + period.end : "";
  if (note.slug === "apple-marketing-spend-fy2026" && plainRange) {
    return "Apple Marketing Spend Rose " + amount + " " + plainRange + " | Novandri";
  }
  const variants = [
    subject + " " + verb + " " + amount + (range ? " " + range : ""),
    subject + " " + verb + " " + amount + (plainRange ? " " + plainRange : ""),
    subject + ": " + phrase + " " + amount + (range ? " " + range : ""),
  ];
  if (period.start && period.end) variants.push(period.start + "–" + period.end + ": " + subject + " " + verb + " " + amount);
  const offset = note.slug === "r5-fp-cpi-totl-bgd" ? 0 : hashSlug(note.slug) % variants.length;
  const ordered = [...variants.slice(offset), ...variants.slice(0, offset)];
  return fitTitle(ordered, subject, amount, pct, range, note.slug);
}

const notes = readdirSync(notesDir).filter((file) => file.endsWith(".mdx")).sort().map((file) => {
  const source = readFileSync(join(notesDir, file), "utf8");
  return { slug: file.replace(/\.mdx$/, ""), file, source, data: matter(source).data };
});
const titles = new Map(notes.map((note) => [note.slug, buildTitle(note)]));
const lengths = [...titles.values()].map((title) => title.length);
const modes = {};
const verbCounts = {};
for (const note of notes) {
  const title = titles.get(note.slug);
  const phrase = title.split(" | ")[0];
  const verb = phrase.match(/\b(Surged|Jumped|Rose|Climbed|Increased|Gained|Fell|Slipped|Declined|Dropped|Reached|Ended|Remained|Stayed|Held)\b/i)?.[1] || "Up/Down";
  verbCounts[verb] = (verbCounts[verb] || 0) + 1;
  const mode = levelDecision(manifestBySlug.get(note.slug) || {}, note, pctChange(manifestBySlug.get(note.slug) || {}, note));
  modes[mode] = (modes[mode] || 0) + 1;
}
const samples = [
  "r5-fp-cpi-totl-bgd", "r5-fp-cpi-totl-fin", "r5-fp-cpi-totl-zg-lka",
  "fred-10-year-yield", "eia-brent-weekly", "r5-sl-uem-totl-zs-aut",
  "japan-life-expectancy", "intel-r-and-d-share-fy2025", "apple-marketing-spend-fy2026",
  "r5-eg-elc-accs-zs-fin", "r4-si-pov-dday-fin",
].map((slug) => ({ slug, title: titles.get(slug), length: titles.get(slug)?.length }));
const stats = {
  notes: notes.length,
  changed: notes.filter((note) => note.data.meta_title !== titles.get(note.slug)).length,
  minLength: Math.min(...lengths),
  maxLength: Math.max(...lengths),
  over55: lengths.filter((length) => length > 55).length,
  missingNumbers: notes.filter((note) => !/\d/.test(titles.get(note.slug))).length,
  duplicateTitles: titles.size - new Set(titles.values()).size,
  modes,
  verbCounts,
  samples,
  longest: [...titles.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 12).map(([slug, title]) => ({ slug, title, length: title.length })),
};
if (dry) {
  if (list && listFile) writeFileSync(listFile, JSON.stringify([...titles].map(([slug, title]) => ({ slug, title }))));
  else console.log(JSON.stringify(list ? [...titles].map(([slug, title]) => ({ slug, title })) : stats, null, 2));
  process.exit(0);
}

let noteFilesUpdated = 0;
for (const note of notes) {
  const title = titles.get(note.slug);
  const frontmatter = note.source.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatter) throw new Error("Missing frontmatter: " + note.file);
  let block = frontmatter[1];
  if (/^meta_title:/m.test(block)) block = block.replace(/^meta_title:.*$/m, "meta_title: " + JSON.stringify(title));
  else block = block.replace(/^(title:.*)$/m, "$1\nmeta_title: " + JSON.stringify(title));
  const updated = note.source.replace(frontmatter[0], "---\n" + block + "\n---");
  if (updated !== note.source) {
    writeFileSync(join(notesDir, note.file), updated, "utf8");
    noteFilesUpdated++;
  }
}
let manifestUpdates = 0;
for (const file of readdirSync(docsDir).filter((name) => /^data-note-batch-.*\.json$/.test(name)).sort()) {
  const filePath = join(docsDir, file);
  const text = readFileSync(filePath, "utf8");
  const chunks = text.split('"slug": "');
  for (let index = 1; index < chunks.length; index++) {
    const slug = chunks[index].slice(0, chunks[index].indexOf('"'));
    const title = titles.get(slug);
    if (!title) continue;
    if (/"meta_title": "[^"]*"/.test(chunks[index])) chunks[index] = chunks[index].replace(/"meta_title": "[^"]*"/, '"meta_title": ' + JSON.stringify(title));
    else chunks[index] = chunks[index].replace(/("title": "[^"]*",)/, "$1\n      \"meta_title\": " + JSON.stringify(title) + ",");
    manifestUpdates++;
  }
  writeFileSync(filePath, chunks.join('"slug": "'), "utf8");
}
console.log(JSON.stringify({ ...stats, noteFilesUpdated, manifestArticlesUpdated: manifestUpdates }, null, 2));
