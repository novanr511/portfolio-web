#!/usr/bin/env node
/** Add one or two contextual, crawlable data-note cards to each note. */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const notesDir = join(root, "src/content/data-analytics/notes");
const docsDir = join(root, "docs");
const dry = process.argv.includes("--dry");
const marker = "{/* related-note-cards:v1 */}";

const manifestBySlug = new Map();
for (const file of readdirSync(docsDir).filter((name) => /^data-note-batch-.*\.json$/.test(name)).sort()) {
  const batch = JSON.parse(readFileSync(join(docsDir, file), "utf8"));
  for (const article of batch.articles) manifestBySlug.set(article.slug, article);
}

function normalizeSource(value) {
  try {
    const url = new URL(value);
    url.pathname = url.pathname.replace(/\/country\/[A-Z]{3}(?=\/indicator\/)/i, "/country/{country}");
    for (const name of ["country", "countryCode", "location"]) {
      if (url.searchParams.has(name)) url.searchParams.set(name, "{country}");
    }
    return url.toString();
  } catch {
    return String(value || "").trim().toLowerCase();
  }
}

function key(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function tokens(value) {
  const stop = new Set(["the", "and", "for", "from", "with", "latest", "data", "series", "note", "reported", "annual", "year", "years", "value", "values", "total", "share", "percent", "rate", "level", "in", "of", "to", "as", "a", "an", "us", "u", "s"]);
  return new Set(key(value).split(/\s+/).filter((word) => word.length > 2 && !stop.has(word)));
}

function similarity(left, right) {
  const a = tokens(left);
  const b = tokens(right);
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared / Math.sqrt(a.size * b.size);
}

function displaySourceLabel(data, manifest, sourceUrl) {
  const label = data.source_label || manifest.source_label || data.source_title || manifest.source_title || "";
  if (label && !/^https?:\/\//i.test(label)) return label;
  try {
    const host = new URL(sourceUrl).hostname;
    if (host.includes("worldbank.org")) return "World Bank Open Data";
    if (host.includes("fred.stlouisfed.org")) return "FRED, Federal Reserve Bank of St. Louis";
    if (host.includes("data-api.ecb.europa.eu")) return "European Central Bank";
    if (host.includes("ec.europa.eu")) return "Eurostat";
    return host.replace(/^www\./, "");
  } catch {
    return label || "Data source";
  }
}

function escapeJsx(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const files = readdirSync(notesDir).filter((name) => name.endsWith(".mdx")).sort();
const notes = files.map((file) => {
  const slug = file.replace(/\.mdx$/, "");
  const source = readFileSync(join(notesDir, file), "utf8");
  const { data } = matter(source);
  const manifest = manifestBySlug.get(slug) || {};
  return {
    file,
    slug,
    source,
    title: data.title || manifest.title || slug,
    region: manifest.region || data.region || "",
    domain: manifest.domain || data.domain || "",
    metric: manifest.metric || data.metric || data.title || slug,
    unit: manifest.unit || manifest.display_unit || data.unit || "",
    sourceUrl: data.source_url || manifest.source_url || "",
    sourceKey: normalizeSource(data.source_url || manifest.source_url || ""),
    sourceLabel: displaySourceLabel(data, manifest, data.source_url || manifest.source_url || ""),
    graphic: data.graphic || manifest.graphic || "",
  };
});

const bySlug = new Map(notes.map((note) => [note.slug, note]));
const outgoing = new Map(notes.map((note) => [note.slug, []]));
const incoming = new Map(notes.map((note) => [note.slug, 0]));
const relationByPair = new Map();
const assigned = new Set();
let exactGroups = 0;
let metricGroups = 0;
let fallbackEdges = 0;
let extraCoverageEdges = 0;

function addEdge(from, to, relation) {
  if (!from || !to || from.slug === to.slug || outgoing.get(from.slug).some((edge) => edge.target === to.slug)) return false;
  if (outgoing.get(from.slug).length >= 2) return false;
  outgoing.get(from.slug).push({ target: to.slug, relation });
  incoming.set(to.slug, incoming.get(to.slug) + 1);
  relationByPair.set(`${from.slug}->${to.slug}`, relation);
  return true;
}

function addRing(group, relation) {
  const ordered = [...group].sort((a, b) => a.slug.localeCompare(b.slug));
  for (let index = 0; index < ordered.length; index++) {
    const from = ordered[index];
    const preferred = from.slug === "r5-fp-cpi-totl-zg-lka"
      ? bySlug.get("r5-fp-cpi-totl-zg-bgd")
      : ordered[(index + 1) % ordered.length];
    addEdge(from, preferred || ordered[(index + 1) % ordered.length], relation);
    assigned.add(ordered[index].slug);
  }
}

function groupedBy(items, getKey) {
  const groups = new Map();
  for (const item of items) {
    const groupKey = getKey(item);
    if (!groupKey) continue;
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(item);
  }
  return groups;
}

for (const group of groupedBy(notes, (note) => note.sourceKey).values()) {
  if (group.length > 1) {
    addRing(group, "same-indicator");
    exactGroups++;
  }
}

const remaining = notes.filter((note) => !assigned.has(note.slug));
for (const group of groupedBy(remaining, (note) => [key(note.metric), key(note.unit), key(note.domain)].join("|")).values()) {
  if (group.length > 1) {
    addRing(group, "same-metric");
    metricGroups++;
  }
}

const unlinked = notes.filter((note) => outgoing.get(note.slug).length === 0);
for (const note of unlinked) {
  const candidates = notes.filter((candidate) => candidate.slug !== note.slug);
  candidates.sort((left, right) => {
    const score = (candidate) =>
      (candidate.region && candidate.region === note.region ? 7 : 0) +
      (candidate.domain && candidate.domain === note.domain ? 4 : 0) +
      (candidate.sourceLabel === note.sourceLabel ? 0.5 : 0) +
      similarity(`${note.metric} ${note.title}`, `${candidate.metric} ${candidate.title}`) * 6 -
      incoming.get(candidate.slug) * 0.25;
    return score(right) - score(left) || left.slug.localeCompare(right.slug);
  });
  const target = candidates[0];
  const relation = target.region === note.region && target.domain === note.domain ? "same-region-domain" : "related-topic";
  if (!addEdge(note, target, relation)) throw new Error(`Could not find a related target for ${note.slug}`);
  fallbackEdges++;
}

// Give any remaining orphan destination one extra, high-relevance incoming path.
// The two-card ceiling keeps the cards useful rather than turning the page into a link farm.
const orphans = notes.filter((note) => incoming.get(note.slug) === 0);
for (const target of orphans) {
  const candidates = notes.filter((source) =>
    source.slug !== target.slug &&
    outgoing.get(source.slug).length < 2 &&
    !outgoing.get(source.slug).some((edge) => edge.target === target.slug)
  );
  candidates.sort((left, right) => {
    const score = (source) =>
      (source.region && source.region === target.region ? 7 : 0) +
      (source.domain && source.domain === target.domain ? 4 : 0) +
      similarity(`${target.metric} ${target.title}`, `${source.metric} ${source.title}`) * 6 -
      outgoing.get(source.slug).length * 0.5;
    return score(right) - score(left) || left.slug.localeCompare(right.slug);
  });
  const source = candidates[0];
  if (!source || !addEdge(source, target, source.region === target.region && source.domain === target.domain ? "same-region-domain" : "related-topic")) {
    throw new Error(`Could not add an inbound path to ${target.slug}`);
  }
  extraCoverageEdges++;
}

function descriptionFor(source, target, relation) {
  if (relation === "same-indicator") {
    return `Explore the same ${target.metric.toLowerCase()} indicator for ${target.region || "another geography"}.`;
  }
  if (relation === "same-metric") {
    return `Compare the same ${target.metric.toLowerCase()} measure for ${target.region || "another subject"}.`;
  }
  if (source.region && source.region === target.region && source.domain === target.domain) {
    return `Explore another ${target.domain.toLowerCase()} measure for ${target.region}: ${target.metric.toLowerCase()}.`;
  }
  return `A related ${target.domain.toLowerCase() || "data"} series: ${target.metric.toLowerCase()}.`;
}

function cardMarkup(source, edge) {
  const target = bySlug.get(edge.target);
  if (!target) throw new Error(`Missing target note: ${edge.target}`);
  if (!target.graphic || !existsSync(join(root, "public", target.graphic.replace(/^\//, "")))) {
    throw new Error(`Missing target thumbnail for ${target.slug}: ${target.graphic}`);
  }
  const attrs = {
    href: `/data-analytics/notes/${target.slug}`,
    title: target.title,
    description: descriptionFor(source, target, edge.relation),
    image: target.graphic,
    sourceLabel: target.sourceLabel,
  };
  const props = Object.entries(attrs).map(([name, value]) => `  ${name}="${escapeJsx(value)}"`).join("\n");
  return `${marker}\n<RelatedNoteCard\n${props}\n/>`;
}

function prepareSource(note) {
  let source = note.source;
  source = source.replace(/\{\/\* related-note-cards:v1 \*\/\}\s*/g, "");
  source = source.replace(/\n?\s*<RelatedNoteCard\b[\s\S]*?\/>\s*/g, "\n\n");
  source = source.replace(/\n?import \{ RelatedNoteCard \} from "@\/components\/related-note-card";\n?/g, "\n");
  source = source.replace(/\n## Related data notes[ \t]*\n(?:[ \t]*\n|[ \t]*[-*][^\n]*(?:\n|$))+/g, "\n");

  const heading = "## What the figures show";
  const start = source.indexOf(heading);
  if (start < 0) throw new Error(`Missing section in ${note.file}: ${heading}`);
  const followingHeading = source.indexOf("\n## ", start + heading.length);
  const insertAt = followingHeading < 0 ? source.length : followingHeading;
  const edges = outgoing.get(note.slug);
  const cards = edges.map((edge) => cardMarkup(note, edge)).join("\n\n");
  source = source.slice(0, insertAt).trimEnd() + `\n\n${cards}\n\n` + source.slice(insertAt).trimStart();

  const imageImport = 'import Image from "next/image";';
  if (!source.includes(imageImport)) throw new Error(`Missing image import in ${note.file}`);
  source = source.replace(imageImport, `${imageImport}\nimport { RelatedNoteCard } from "@/components/related-note-card";`);
  return source;
}

const plans = notes.map((note) => ({
  slug: note.slug,
  links: outgoing.get(note.slug).map((edge) => ({ target: edge.target, relation: edge.relation })),
}));
const noInbound = notes.filter((note) => incoming.get(note.slug) === 0);
const tooMany = notes.filter((note) => outgoing.get(note.slug).length > 2);
if (noInbound.length || tooMany.length) throw new Error(`Link graph QA failed: ${noInbound.length} orphan destinations, ${tooMany.length} over-linked notes`);

let changed = 0;
for (const note of notes) {
  const next = prepareSource(note);
  if (next !== note.source) {
    changed++;
    if (!dry) writeFileSync(join(notesDir, note.file), next, "utf8");
  }
}

console.log(JSON.stringify({
  dry,
  files: notes.length,
  changed,
  exactIndicatorGroups: exactGroups,
  sameMetricGroups: metricGroups,
  fallbackEdges,
  extraCoverageEdges,
  cards: plans.reduce((sum, note) => sum + note.links.length, 0),
  notesWithOneCard: plans.filter((note) => note.links.length === 1).length,
  notesWithTwoCards: plans.filter((note) => note.links.length === 2).length,
  minimumIncomingLinks: Math.min(...notes.map((note) => incoming.get(note.slug))),
  maximumIncomingLinks: Math.max(...notes.map((note) => incoming.get(note.slug))),
  sampleLinks: plans.filter((note) => ["r5-fp-cpi-totl-zg-lka", "apple-marketing-spend-fy2026", "ecb-eur-usd-rate", "fred-10-year-yield"].includes(note.slug)),
}, null, 2));
