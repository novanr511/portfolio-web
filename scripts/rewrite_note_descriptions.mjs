#!/usr/bin/env node
/** Generate distinct, data-grounded meta descriptions for data notes. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const notesDir = join(root, "src/content/data-analytics/notes");
const docsDir = join(root, "docs");
const dry = process.argv.includes("--dry");
const listFileArg = process.argv.find((a) => a.startsWith("--list-file="));
const listFile = listFileArg ? listFileArg.slice("--list-file=".length) : "";

const METRIC_LABEL = new Map(Object.entries({
  "Consumer price index": "Consumer price index", "Consumer price index, all items": "Consumer price index",
  "Consumer price inflation": "Consumer price inflation", "Maternal mortality ratio": "Maternal mortality",
  "DPT immunization coverage": "DPT immunization", "Life expectancy at birth, total (years)": "Life expectancy",
  "Life expectancy at birth": "Life expectancy", "Extreme poverty": "Extreme poverty",
  "Poverty headcount ratio at 3.00 dollars a day": "Extreme poverty",
  "Current health expenditure": "Health spending", "New business density": "Business density",
  "Electricity access": "Electricity access", "Renewable electricity output": "Renewable electricity",
  "Electric power consumption per capita": "Power use per capita", "Energy use per capita": "Energy use per capita",
  "Labor force participation": "Labor participation", "Unemployment rate": "Unemployment",
  "Unemployment, total (% of total labor force) (modeled ILO estimate)": "Unemployment",
  "Fertility rate": "Fertility", "Population aged 65 and above": "Population age 65+",
  "Urban population share": "Urban population", "Household consumption expenditure": "Household consumption",
  "Household consumption per capita": "Consumption per capita", "GDP (current US$)": "GDP",
  "Exports of goods and services (current US$)": "Exports", "GDP": "GDP", "Population": "Population",
  "Imports": "Imports", "Exports": "Exports",
  "Research and development expense": "R&D spending", "Selling and marketing expense": "Marketing spend",
  "Selling, general and administrative expense": "SG&A expense",
}));

function shortMetric(metric, fallback) {
  if (METRIC_LABEL.has(metric)) return METRIC_LABEL.get(metric);
  return String(fallback || metric || "Data series")
    .replace(/\b(Latest|Latest Four|Latest Observations|Observations|Across|the|in|as Share of Revenue|FY\d{4})\b/gi, " ")
    .replace(/[^A-Za-z0-9+&/–-]+/g, " ").trim().split(/\s+/).slice(0, 3).join(" ");
}
function shortRegion(region) {
  if (region === "United States") return "US";
  if (region === "United Kingdom") return "UK";
  if (region === "Korea, Rep.") return "South Korea";
  if (region === "Egypt, Arab Rep.") return "Egypt";
  if (!region || region === "Global") return "";
  return region;
}
function shortSource(source) {
  if (/US Energy Information Administration/i.test(source)) return "EIA";
  if (/Federal Reserve Bank of St\. Louis/i.test(source)) return "FRED";
  return String(source).replace(/,.*$/, "");
}
function fmt(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value);
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 3, minimumFractionDigits: 0 }).format(n);
}
function subjectOf(article, note) {
  const metric = shortMetric(article.metric || note.data.metric || "", note.data.title);
  if (article.company) return article.company + " " + metric;
  const region = shortRegion(article.region || note.data.region || "");
  if (!region || /^US /i.test(metric)) return metric;
  return metric + " in " + region;
}
function buildDescription(note, article) {
  if (note.slug === "apple-marketing-spend-fy2026") return note.data.description;
  const source = article.source_label || note.data.source_label || "the cited source";
  const retrieved = article.retrieved_at || note.data.retrieved_at || "";
  const points = article.points || [];
  if (points.length >= 2) {
    const first = points[0], last = points.at(-1);
    const unit = String(article.unit || note.data.unit || "");
    const text = subjectOf(article, note) + ": " + fmt(first.value) + " in " + first.label + " to " + fmt(last.value) + " in " + last.label + (unit ? " (" + unit + ")" : "");
    const tail = ". Source: " + source + (retrieved ? "; retrieved " + retrieved : "") + ".";
    return fit(text, tail, subjectOf(article, note), first, last, source);
  }
  const years = article.years || [];
  if (years.length >= 2) {
    const first = years[0], last = years.at(-1);
    const fy = (y) => "FY" + String(y.start).slice(0, 4);
    const text = subjectOf(article, note) + " as share of revenue: " + fmt(first.share) + "% in " + fy(first) + " to " + fmt(last.share) + "% in " + fy(last);
    const tail = ". Source: " + source + (retrieved ? "; retrieved " + retrieved : "") + ".";
    return fit(text, tail, subjectOf(article, note), { label: fy(first), value: first.share }, { label: fy(last), value: last.share }, source);
  }
  throw new Error("No data for " + note.slug);
}
function fit(text, tail, subject, first, last, source) {
  if ((text + tail).length <= 160) return text + tail;
  const shortSourceName = shortSource(source);
  const shortTail = ". Source: " + shortSourceName + ".";
  if ((text + shortTail).length <= 160) return text + shortTail;
  const short = subject + ": " + fmt(first.value) + " in " + first.label + " to " + fmt(last.value) + " in " + last.label;
  if ((short + shortTail).length <= 160) return short + shortTail;
  throw new Error("Cannot fit description: " + subject);
}

const manifestBySlug = new Map();
for (const file of readdirSync(docsDir).filter((n) => /^data-note-batch-.*\.json$/.test(n)).sort()) {
  for (const a of JSON.parse(readFileSync(join(docsDir, file), "utf8")).articles) manifestBySlug.set(a.slug, a);
}
const notes = readdirSync(notesDir).filter((n) => n.endsWith(".mdx")).sort().map((f) => ({
  slug: f.slice(0, -4), file: f, source: readFileSync(join(notesDir, f), "utf8"),
  data: matter(readFileSync(join(notesDir, f), "utf8")).data,
}));
const descriptions = new Map(notes.map((n) => [n.slug, buildDescription(n, manifestBySlug.get(n.slug) || {})]));
const lengths = [...descriptions.values()].map((d) => d.length);
const stats = {
  notes: notes.length,
  minLength: Math.min(...lengths), maxLength: Math.max(...lengths),
  over160: lengths.filter((l) => l > 160).length,
  unique: new Set(descriptions.values()).size,
  changed: notes.filter((n) => n.data.description !== descriptions.get(n.slug)).length,
  samples: ["r5-fp-cpi-totl-fin", "r5-sh-sta-mmrt-aut", "fred-10-year-yield", "eia-brent-weekly", "r4-si-pov-dday-fin", "alphabet-r-and-d-share-fy2025", "apple-marketing-spend-fy2026"].map((s) => ({ slug: s, description: descriptions.get(s), length: descriptions.get(s)?.length })),
};
if (dry) {
  if (listFile) writeFileSync(listFile, JSON.stringify([...descriptions].map(([slug, description]) => ({ slug, description }))));
  else console.log(JSON.stringify(stats, null, 2));
  process.exit(0);
}
let notesUpdated = 0;
for (const note of notes) {
  const fm = note.source.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) throw new Error("Missing frontmatter " + note.slug);
  const block = fm[1].replace(/^description:.*$/m, "description: " + JSON.stringify(descriptions.get(note.slug)));
  const updated = note.source.replace(fm[0], "---\n" + block + "\n---");
  if (updated !== note.source) { writeFileSync(join(notesDir, note.file), updated, "utf8"); notesUpdated++; }
}
let manifestUpdated = 0;
for (const file of readdirSync(docsDir).filter((n) => /^data-note-batch-.*\.json$/.test(n)).sort()) {
  const p = join(docsDir, file);
  const chunks = readFileSync(p, "utf8").split('"slug": "');
  for (let i = 1; i < chunks.length; i++) {
    const slug = chunks[i].slice(0, chunks[i].indexOf('"'));
    const d = descriptions.get(slug);
    if (!d) continue;
    chunks[i] = chunks[i].replace(/("description": "(?:\\.|[^"\\])*",)/, '"description": ' + JSON.stringify(d) + ',');
    manifestUpdated++;
  }
  writeFileSync(p, chunks.join('"slug": "'), "utf8");
}
console.log(JSON.stringify({ ...stats, notesUpdated, manifestUpdated }, null, 2));
