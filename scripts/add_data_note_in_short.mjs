#!/usr/bin/env node
/**
 * Add a plain-language "In short" block to data notes from batch manifests.
 * No new numbers: every numeric token in the generated block must already
 * exist in the manifest entry or in the article body.
 *
 * Usage:
 *   node scripts/add_data_note_in_short.mjs --dry
 *   node scripts/add_data_note_in_short.mjs
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const notesDir = join(root, "src/content/data-analytics/notes");
const docsDir = join(root, "docs");
const dry = process.argv.includes("--dry");
const sampleSlugs = new Set((process.env.SAMPLE_SLUGS || "").split(",").filter(Boolean));
const cleanSlugs = new Set((process.env.CLEAN_SAMPLE || "").split(",").filter(Boolean));

const manifests = readdirSync(docsDir)
  .filter((name) => /^data-note-batch-.*\.json$/.test(name))
  .sort()
  .map((name) => join(docsDir, name));

const bySlug = new Map();
for (const file of manifests) {
  const batch = JSON.parse(readFileSync(file, "utf8"));
  for (const article of batch.articles) bySlug.set(article.slug, article);
}

const ABBREVIATIONS = [
  [/U\.S\./g, "U__S__"],
  [/e\.g\./g, "e__g__"],
  [/i\.e\./g, "i__e__"],
  [/v\.s\./g, "v__s__"],
];
function splitSentences(text) {
  let protectedText = text;
  for (const [pattern, token] of ABBREVIATIONS) protectedText = protectedText.replace(pattern, token);
  const parts = protectedText.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean);
  return parts.map((part) => {
    let restored = part;
    for (const [pattern, token] of ABBREVIATIONS) restored = restored.split(token).join(pattern.source.replace(/\\/g, ""));
    return restored;
  });
}
function stripSiblingSentences(text) {
  return splitSentences(text).filter((sentence) => !/sibling article/i.test(sentence)).join(" ");
}
function isProseLine(line) {
  if (line.length < 80) return false;
  if (/^(#{1,6} |\||<|- |\d+\. |import |---)/.test(line)) return false;
  if (!/[.!?]$/.test(line)) return false;
  return true;
}
function cleanProse(source) {
  let removed = 0;
  const changes = [];
  const lines = source.split("\n").map((line) => {
    if (!isProseLine(line) || !/sibling article/i.test(line)) return line;
    const cleaned = stripSiblingSentences(line);
    if (cleaned !== line) { removed++; changes.push({ before: line, after: cleaned }); }
    return cleaned;
  });
  return { source: lines.join("\n"), removed, changes };
}

function unitFromDisplay(display) {
  return String(display).replace(/^[+-]?\d[\d,]*(?:\.\d+)?\s*/, "").trim();
}
const THE_REGIONS = new Set(["Euro area", "Netherlands", "Philippines", "United Kingdom", "United States"]);
function regionPhrase(region) {
  if (!region) return "";
  return THE_REGIONS.has(region) ? "the " + region : region;
}
function subjectFor(entry) {
  const metric = entry.metric || entry.title || "";
  const region = regionPhrase(entry.region || "");
  if (region && !metric.toLowerCase().includes(region.replace(/^the /, "").toLowerCase())) return metric + " in " + region;
  return metric;
}
function labelParts(label) {
  const value = String(label);
  const month = /(?:January|February|March|April|May|June|July|August|September|October|November|December)/i.test(value);
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(value);
  return { preposition: month || iso ? "on" : "in", label: value };
}
function monotonic(values) {
  if (values.length < 2) return "none";
  let up = 0, down = 0;
  for (let i = 1; i < values.length; i++) {
    if (values[i] > values[i - 1]) up++;
    else if (values[i] < values[i - 1]) down++;
  }
  if (up === values.length - 1) return "up";
  if (down === values.length - 1) return "down";
  if (up === 0 && down === 0) return "flat";
  return "mixed";
}
function buildLevelBlock(entry) {
  const points = entry.points;
  const derived = entry.derived || {};
  const first = points[0];
  const last = points[points.length - 1];
  const change = derived.change_first_last;
  const pct = derived.pct_first_last;
  const subject = subjectFor(entry);
  const step = monotonic(points.map((point) => point.value));

  const firstLabel = labelParts(first.label);
  const lastLabel = labelParts(last.label);
  const absoluteUnit = (() => {
    const unit = unitFromDisplay(last.display);
    if (unit === "percent") return "percentage points";
    if (unit.startsWith("percent of ")) return "percentage points of " + unit.slice("percent of ".length);
    return unit;
  })();
  let lead;
  if (step === "flat" || change === 0) {
    lead = subject + " was unchanged at " + last.display + " across the " + points.length +
      " reported observations from " + firstLabel.label + " to " + lastLabel.label + ".";
  } else {
    const verb = change > 0 ? "rose" : "fell";
    const safePct = Number.isFinite(pct) && Math.abs(pct) <= 150 && first.value > 0 && last.value > 0;
    const amount = safePct
      ? ", a " + Math.abs(pct) + "% " + (change > 0 ? "rise" : "fall") + "."
      : ", a " + (change > 0 ? "rise" : "fall") + " of " + Math.abs(change) + " " + absoluteUnit + ".";
    lead = subject + " " + verb + " from " + first.display + " " + firstLabel.preposition + " " + firstLabel.label +
      " to " + last.display + " " + lastLabel.preposition + " " + lastLabel.label + amount;
  }

  let stepSentence = "";
  if (step === "up") stepSentence = " Each reported step in the series was higher than the one before it.";
  if (step === "down") stepSentence = " Each reported step in the series was lower than the one before it.";

  return "## In short\n\n" + lead + stepSentence +
    " The source reports the values and gives no explanation, so this describes what happened rather than why.\n\n";
}
function buildShareBlock(entry, source) {
  const rows = source.split("\n").filter((line) => /^\|/.test(line)).map((line) =>
    line.split("|").map((cell) => cell.trim()).filter(Boolean)
  );
  const shares = rows.filter((cells) => /share of revenue/i.test(cells[0]) && cells.length >= 4);
  if (shares.length < 2) return null;
  const firstRow = shares[0];
  const lastRow = shares[shares.length - 1];
  const direction = entry.derived?.share_change_first_last_direction;
  const magnitude = Math.abs(entry.derived?.share_change_first_last_magnitude ?? 0);
  if (!direction || !Number.isFinite(magnitude)) return null;
  const subject = String(entry.title).split(/ as Share of Revenue/i)[0];
  const verb = direction === "decline" ? "fell" : "rose";
  const lead = subject + " as a share of revenue " + verb + " from " + firstRow[1] +
    " percent in " + firstRow[3] + " to " + lastRow[1] + " percent in " + lastRow[3] +
    ", a " + (direction === "decline" ? "fall" : "rise") + " of " + magnitude + " percentage points.";
  return "## In short\n\n" + lead +
    " The source reports expense and revenue separately and gives no explanation, so this describes the ratio rather than why it changed.\n\n";
}

function numbersIn(text) {
  return (text.match(/-?\d[\d,]*(?:\.\d+)?/g) || []).map((n) => n.replace(/,/g, ""));
}
function numbersSafe(block, entry, source) {
  const haystack = (JSON.stringify(entry) + " " + source).replace(/,/g, "");
  return numbersIn(block).every((number) => haystack.includes(number));
}

const sample = [];
let inserted = 0, cleaned = 0, skipped = 0, skippedNoData = 0, unsafe = 0;
const files = readdirSync(notesDir).filter((name) => name.endsWith(".mdx")).sort();
for (const name of files) {
  const path = join(notesDir, name);
  let source = readFileSync(path, "utf8");
  const entry = bySlug.get(name.replace(/\.mdx$/, ""));

  const cleanedResult = cleanProse(source);
  if (cleanedResult.removed > 0) {
    if (cleanSlugs.has(name.replace(/\.mdx$/, ""))) {
      for (const change of cleanedResult.changes) {
        console.log("CLEANED " + name + "\nBEFORE: " + change.before + "\nAFTER:  " + change.after + "\n");
      }
    }
    if (!dry) writeFileSync(path, cleanedResult.source, "utf8");
    source = cleanedResult.source;
    cleaned++;
  }

  if (source.includes("## In short")) { skipped++; continue; }
  if (!entry) { skippedNoData++; continue; }

  const block = (entry.points || []).length
    ? buildLevelBlock(entry)
    : buildShareBlock(entry, source);
  if (!block) { skippedNoData++; continue; }
  if (!numbersSafe(block, entry, source)) { unsafe++; continue; }

  const marker = 'import Image from "next/image";\n\n';
  if (!source.includes(marker)) { skippedNoData++; continue; }
  const updated = source.replace(marker, marker + block);
  if (sample.length < 6 || sampleSlugs.has(name.replace(/\.mdx$/, ""))) sample.push(name + "\n" + block.trim());
  if (!dry) writeFileSync(path, updated, "utf8");
  inserted++;
}

console.log(JSON.stringify({ dry, files: files.length, inserted, cleaned, skippedExisting: skipped, skippedNoData, unsafe }, null, 2));
if (dry && sample.length) console.log("\n=== SAMPLES ===\n" + sample.join("\n---\n"));
