#!/usr/bin/env node
/** Deterministic narrative pass for data notes. Idempotent, no new numbers. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const notesDir = join(root, "src/content/data-analytics/notes");
const docsDir = join(root, "docs");
const dry = process.argv.includes("--dry");
const MARKER = "{/* narrative-revamp:v1 */}";

const bySlug = new Map();
for (const name of readdirSync(docsDir).filter(n => /^data-note-batch-.*\.json$/.test(n)).sort()) {
  const batch = JSON.parse(readFileSync(join(docsDir, name), "utf8"));
  for (const article of batch.articles) bySlug.set(article.slug, article);
}

const ABBREV = [[/U\.S\./g,"U__S__"],[/e\.g\./g,"e__g__"],[/i\.e\./g,"i__e__"],[/v\.s\./g,"v__s__"]];
function sentences(text) {
  let t = text;
  for (const [re, token] of ABBREV) t = t.replace(re, token);
  return t.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean).map(part => {
    let out = part;
    for (const [re, token] of ABBREV) out = out.split(token).join(re.source.replace(/\\/g, ""));
    return out.trim();
  });
}
function proseLine(line) {
  if (line.length < 80 || /^(#{1,6} |\||<|- |\d+\. |import |---)/.test(line)) return false;
  return /[.!?]$/.test(line);
}
function reflow(source) {
  let inShort = false;
  return source.split("\n").map(line => {
    if (/^## In short\s*$/.test(line)) { inShort = true; return line; }
    if (/^## /.test(line)) inShort = false;
    if (inShort || !proseLine(line)) return line;
    return sentences(line).join("\n\n");
  }).join("\n");
}
function moveKeyPoint(source) {
  const start = source.indexOf("## What would change the reading");
  if (start < 0) return { source, point: null };
  const rest = source.slice(start);
  const next = rest.indexOf("\n## ", 5);
  const section = next < 0 ? rest : rest.slice(0, next);
  const re = /(does not state a reason|gives no reason|no cause|cannot support a causal claim|not state a reason|gives no explanation)/i;
  for (const line of section.split("\n")) {
    if (!proseLine(line)) continue;
    const parts = sentences(line);
    const i = parts.findIndex(s => re.test(s));
    if (i < 0) continue;
    const point = parts[i];
    const remaining = parts.filter((_, j) => j !== i).join(" ");
    return { source: remaining ? source.replace(line, remaining) : source.replace(line + "\n", ""), point };
  }
  return { source, point: null };
}
function unitFrom(display) {
  const unit = String(display).replace(/^[+-]?\d[\d,]*(?:\.\d+)?\s*/, "").trim();
  if (unit === "percent") return "percentage points";
  if (unit.startsWith("percent of ")) return "percentage points of " + unit.slice("percent of ".length);
  return unit;
}
function esc(value) { return String(value).replace(/"/g, "\\\""); }
function numberSafe(text, entry, source) {
  const hay = (JSON.stringify(entry) + " " + source).replace(/,/g, "");
  const tokens = text.match(/-?\d[\d]*(?:\.\d+)?/g) || [];
  return tokens.every(n => hay.includes(n.replace(/,/g, "")));
}
function shareRows(source) {
  const rows = source.split("\n").filter(l => /^\|/.test(l)).map(l => l.split("|").map(c => c.trim()).filter(Boolean));
  return rows.filter(c => /share of revenue/i.test(c[0]) && c.length >= 4);
}
function keyFigures(entry, source) {
  const sourceName = esc(entry.source_label || entry.source_title || "Source");
  let points = entry.points || [];
  if (points.length < 2) {
    const shares = shareRows(source);
    if (shares.length < 2) return null;
    points = [shares[0], shares[shares.length - 1]].map(c => ({ display: c[1] + " percent", label: c[3] }));
  }
  const first = points[0];
  const previous = points.length > 2 ? points[points.length - 2] : first;
  const last = points[points.length - 1];
  const chosen = [first, previous, last].filter((p, i, arr) => arr.findIndex(q => q.display === p.display && q.label === p.label) === i);
  const items = chosen.map(p => {
    const match = String(p.display).match(/^([+-]?\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!match) throw new Error("Unparseable KeyFigures value: " + p.display);
    const value = match[1];
    const unit = match[2].trim().replace(/^%$/, "percent");
    const label = unit && !p.label.toLowerCase().includes(unit.toLowerCase())
      ? p.label + " · " + unit
      : p.label;
    return "  { value: \"" + esc(value) + "\", label: \"" + esc(label) + "\", source: \"" + sourceName + "\" }";
  }).join(",\n");
  return "<KeyFigures items={[\n" + items + "\n]} />";
}
function details(entry, source) {
  const d = entry.derived || {};
  const points = entry.points || [];
  const lines = ["<details>", "<summary>Show the calculation</summary>", ""];
  if (points.length >= 2) {
    const unit = unitFrom(points[points.length - 1].display);
    const firstUp = (d.change_first_last || 0) >= 0;
    const prevUp = (d.change_prev_last || 0) >= 0;
    lines.push("Absolute change is latest value minus earlier value. Percentage change is that change divided by the earlier value, times 100.");
    lines.push("");
    lines.push("First to latest: the series " + (firstUp ? "rose" : "fell") + " by " + Math.abs(d.change_first_last || 0) + " " + unit + ", a " + Math.abs(d.pct_first_last || 0) + "% " + (firstUp ? "rise" : "fall") + ".");
    lines.push("Previous to latest: the series " + (prevUp ? "rose" : "fell") + " by " + Math.abs(d.change_prev_last || 0) + " " + unit + ", a " + Math.abs(d.pct_prev_last || 0) + "% " + (prevUp ? "rise" : "fall") + ".");
  } else if (Number.isFinite(d.share_change_first_last_magnitude)) {
    const shares = shareRows(source);
    if (shares.length < 2) return null;
    const dirWord = d.share_change_first_last_direction === "decline" ? "fall" : "rise";
    lines.push("Share of revenue is expense divided by revenue, times 100.");
    lines.push("");
    lines.push("First to latest: " + shares[0][1] + " percent in " + shares[0][3] + " to " + shares[shares.length - 1][1] + " percent in " + shares[shares.length - 1][3] + ", a " + dirWord + " of " + Math.abs(d.share_change_first_last_magnitude) + " percentage points.");
  } else return null;
  lines.push("", "</details>", "");
  return lines.join("\n");
}

let changed = 0, skipped = 0, noData = 0, unsafe = 0;
const samples = [];
for (const name of readdirSync(notesDir).filter(n => n.endsWith(".mdx")).sort()) {
  const path = join(notesDir, name);
  let source = readFileSync(path, "utf8");
  if (source.includes(MARKER) || /<(Lead|PullQuote)>[\s\S]*?<\/(Lead|PullQuote)>/.test(source)) { skipped++; continue; }
  if (!source.includes("## In short")) { noData++; continue; }
  const entry = bySlug.get(name.replace(/\.mdx$/, ""));
  if (!entry) { noData++; continue; }
  const kf = keyFigures(entry, source);
  const det = details(entry, source);
  if (!kf || !det || !numberSafe(kf + det, entry, source)) { unsafe++; continue; }
  const moved = moveKeyPoint(source);
  source = reflow(moved.source);
  const importMarker = 'import Image from "next/image";\n\n';
  if (!source.includes(importMarker)) { unsafe++; continue; }
  source = source.replace(importMarker, importMarker + MARKER + "\n\n");
  const shortRe = /## In short\n\n[\s\S]*?\n\n/;
  if (!shortRe.test(source)) { unsafe++; continue; }
  source = source.replace(shortRe, match => match + kf + "\n\n");
  if (moved.point) {
    const heading = "## What would change the reading\n\n";
    if (source.includes(heading)) source = source.replace(heading, heading + "<KeyPoint>\n" + moved.point + "\n</KeyPoint>\n\n");
  }
  const tableMarker = source.includes("| Comparison | Value | Period | Status |") ? "| Comparison | Value | Period | Status |" : "| Metric | Value | Unit | Period | Status |";
  if (!source.includes(tableMarker)) { unsafe++; continue; }
  source = source.replace(tableMarker, det + tableMarker);
  if (samples.length < 3) samples.push(name + "\n" + kf + "\n" + det);
  if (!dry) writeFileSync(path, source, "utf8");
  changed++;
}
console.log(JSON.stringify({ dry, changed, skipped, noData, unsafe }, null, 2));
if (dry && samples.length) console.log("\n=== SAMPLES ===\n" + samples.join("\n---\n"));
