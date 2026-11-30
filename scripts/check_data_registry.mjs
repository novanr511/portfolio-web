#!/usr/bin/env node
/**
 * Validate the data registry before any dataset page is built.
 */
import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registryDir = join(root, "data", "registry");
const required = [
  "id", "title", "domain", "source_title", "source_url", "retrieved_at",
  "license_note", "unit", "frequency", "geography", "period_start",
  "period_end", "columns", "file", "checksum", "stories",
  "method_note", "revision_note",
];

const files = (await readdir(registryDir)).filter((f) => f.endsWith(".json")).sort();
const problems = [];
const ids = new Set();

for (const file of files) {
  let entry;
  try {
    entry = JSON.parse(await readFile(join(registryDir, file), "utf8"));
  } catch (err) {
    problems.push(file + ": invalid JSON: " + err.message);
    continue;
  }
  for (const key of required) {
    if (entry[key] === undefined || entry[key] === null || entry[key] === "") {
      problems.push(file + ": missing " + key);
    }
  }
  if (!/^[a-z0-9-]+$/.test(entry.id)) problems.push(file + ": invalid id " + entry.id);
  if (ids.has(entry.id)) problems.push(file + ": duplicate id " + entry.id);
  ids.add(entry.id);
  if (!/^https?:\/\//.test(entry.source_url)) problems.push(file + ": source_url is not http");
  const url = new URL(entry.source_url);
  if (url.pathname === "/" || url.pathname === "") problems.push(file + ": source_url is a homepage");
  if (!Array.isArray(entry.columns) || entry.columns.length < 2) problems.push(file + ": columns must have at least two fields");
  if (!Array.isArray(entry.stories)) problems.push(file + ": stories must be an array");
  const dataPath = join(root, entry.file);
  let raw;
  try {
    raw = await readFile(dataPath);
  } catch {
    problems.push(file + ": data file missing " + entry.file);
    continue;
  }
  const digest = createHash("sha256").update(raw).digest("hex");
  if (digest !== entry.checksum) problems.push(file + ": checksum mismatch");
  const lines = raw.toString("utf8").trim().split("\n");
  if (lines.length < 5) problems.push(file + ": fewer than four observations");
  if (lines[0].trim() !== "period,value") problems.push(file + ": unexpected header");
  for (const slug of entry.stories) {
    try {
      await readFile(join(root, "src", "content", "data-analytics", "notes", slug + ".mdx"));
    } catch {
      problems.push(file + ": story file missing " + slug);
    }
  }
}

console.log("datasets: " + files.length);
if (problems.length === 0) {
  console.log("no registry problems.");
  process.exit(0);
}
console.error(problems.length + " registry problem(s):");
for (const p of problems) console.error("  - " + p);
process.exit(1);
