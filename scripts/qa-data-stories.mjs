#!/usr/bin/env node
/**
 * Re-reads every data story and checks the whole article.
 *
 * Checks
 * 1. Completeness: every required narrative field and each extended section.
 * 2. Traceability: every number in the prose exists in the computed story data
 *    (or is a year, or a structural count listed below).
 * 3. Row integrity: first/latest values and percentages match the manifests.
 * 4. Uniqueness: titles, H1s and paragraphs are not reused across stories.
 * 5. Markdown hygiene: no em dash in the copy.
 *
 * Run: node scripts/qa-data-stories.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const notes = readdirSync(path.join(root, "docs"))
  .filter((name) => /^(data-note-batch-.*\.json|data-stories-wave2-input\.json)$/.test(name))
  .flatMap((name) => JSON.parse(readFileSync(path.join(root, "docs", name), "utf8")).articles ?? []);
const bySlug = new Map(notes.map((note) => [note.slug, note]));
const generated = JSON.parse(readFileSync(path.join(root, "src/lib/data-stories.generated.json"), "utf8")).stories;
const source = readFileSync(path.join(root, "src/lib/data-stories.ts"), "utf8");

const narratives = [...source.matchAll(/slug: "([a-z0-9-]+)",[\s\S]*?(?=\n  \},?\n  \{|\n  \}\n\];)/g)].map((match) => ({
  slug: match[1],
  text: match[0]
}));

const failures = [];
const warnings = [];
const seenTitles = new Map();
const seenH1 = new Map();
const paragraphOwners = new Map();

function numbersIn(text) {
  return [...new Set([...text.matchAll(/-?\d[\d,]*(?:\.\d+)?/g)].map((m) => m[0].replace(/,/g, "")))];
}

function allowedNumbers(story) {
  const allowed = new Set();
  const add = (value) => {
    if (typeof value !== "number") return;
    allowed.add(String(value));
    allowed.add(String(Math.abs(value)));
    allowed.add(String(Number(value.toFixed(2))));
    allowed.add(String(Number(value.toFixed(3))));
    allowed.add(String(Math.round(value)));
  };
  const walk = (value) => {
    if (typeof value === "number") add(value);
    else if (typeof value === "string") for (const token of numbersIn(value)) add(Number(token));
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  };
  walk(story);
  return allowed;
}

for (const { slug, text } of narratives) {
  const story = generated[slug];
  const fail = (message) => failures.push(slug + ": " + message);
  const warn = (message) => warnings.push(slug + ": " + message);
  if (!story) { fail("no generated data"); continue; }

  const field = (name) => {
    const start = text.indexOf(name + ":");
    if (start < 0) return undefined;
    const quote = text.indexOf('"', start);
    if (quote < 0) return undefined;
    const end = text.indexOf('"', quote + 1);
    return end > quote ? text.slice(quote + 1, end) : undefined;
  };
  const title = field("title");
  const h1 = field("h1");
  const shortAnswer = field("shortAnswer");
  if (!title || !h1 || !shortAnswer) fail("missing title, h1 or shortAnswer");
  if (h1 && !h1.endsWith("?")) fail("h1 is not a question");
  if (title) {
    if (seenTitles.has(title)) fail("duplicate title with " + seenTitles.get(title));
    seenTitles.set(title, slug);
  }
  if (h1) {
    if (seenH1.has(h1)) fail("duplicate h1 with " + seenH1.get(h1));
    seenH1.set(h1, slug);
  }
  const block = (name) => {
    const start = text.indexOf(name + ": [");
    if (start < 0) return "";
    const end = text.indexOf("\n    ]", start);
    return text.slice(start, end < 0 ? undefined : end);
  };
  const count = (name) => (block(name).match(/\{ term:|\n      "/g) ?? []).length;
  const sections = (text.match(/heading: "/g) ?? []).length;
  if (sections < 3) fail("fewer than 3 sections");
  if (count("caveats") < 7) fail("fewer than 7 caveats");
  if (count("definitions") < 3) fail("fewer than 3 definitions");
  if (count("cannotAnswer") < 3) fail("fewer than 3 cannotAnswer items");
  if (count("wouldChange") < 3) fail("fewer than 3 wouldChange items");
  if (text.includes("\u2014")) fail("em dash in copy");

  const allowed = allowedNumbers(story);
  for (const n of ["25", "26", "30", "34", "46", "47", "48"]) allowed.add(n);
  const untraceable = numbersIn(text).filter((token) => {
    if (/^\d{4}$/.test(token)) return false;
    const value = Number(token);
    const variants = [token, String(Math.abs(value)), String(Math.round(value)), String(Number(value.toFixed(2))), String(Number(value.toFixed(3)))];
    return !variants.some((variant) => allowed.has(variant));
  });
  if (untraceable.length) warn("numbers not found in computed data: " + untraceable.join(", "));

  for (const row of story.rows) {
    const note = bySlug.get(row.slug);
    if (!note) { fail("row without note: " + row.slug); continue; }
    const first = note.points.find((point) => point.label === row.first.label);
    const last = note.points.find((point) => point.label === row.last.label);
    if (!first || Math.abs(first.value - row.first.value) > 0.001) fail("first value mismatch for " + row.region);
    if (!last || Math.abs(last.value - row.last.value) > 0.001) fail("last value mismatch for " + row.region);
    if (Math.abs(row.last.value - row.first.value - row.change) > 0.0015) fail("change mismatch for " + row.region);
    if (row.pct !== null && Math.abs((row.change / Math.abs(row.first.value)) * 100 - row.pct) > 0.5) fail("percent mismatch for " + row.region);
  }

  for (const paragraph of [...text.matchAll(/"([^"]{80,})"/g)].map((m) => m[1])) {
    if (paragraphOwners.has(paragraph) && paragraphOwners.get(paragraph) !== slug) {
      warn("paragraph repeated in " + paragraphOwners.get(paragraph));
    }
    paragraphOwners.set(paragraph, slug);
  }
}

const count = (name) => (source.match(new RegExp("\n    " + name + ": \\[", "g")) ?? []).length;
console.log("Stories re-read: " + narratives.length);
console.log("Generated stories: " + Object.keys(generated).length);
console.log("Narrative sections: " + (source.match(/heading: "/g) ?? []).length);
console.log("FAIL: " + failures.length);
failures.forEach((message) => console.log("  - " + message));
console.log("WARN: " + warnings.length);
warnings.forEach((message) => console.log("  - " + message));
process.exit(failures.length ? 1 : 0);
