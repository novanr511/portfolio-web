import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { analyticsWork } from "@/lib/data-analytics";
import { answers } from "@/lib/answers";
import { dataStoryCategories } from "@/lib/data-story-archive";
import { getSortedArticles } from "@/lib/articles";
import { getProjectStudies } from "@/lib/project-studies";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { getDatasets, readDatasetRows } from "@/lib/data-library";

/**
 * llms-full.txt (https://llmstxt.org) — the complete published content as
 * plain markdown for LLM ingestion. Article bodies are read straight from the
 * MDX sources so they match what readers see, but only the curated allowlist
 * from getSortedArticles() is included. With Cache Components enabled this
 * route is prerendered at build time; no `dynamic` segment config is needed
 * (and `force-static` is incompatible with cacheComponents).
 */
async function buildLlmsFullText(): Promise<string> {
  'use cache';
  cacheLife('days');
  const sortedArticles = await getSortedArticles();
  const studies = await getProjectStudies();
  const dataStoryCategoryLines = dataStoryCategories()
    .map(
      (c) =>
        `- [${c.domain}](${site.url}/data-analytics/data-story/${c.slug}): ${c.items.length} source-backed data notes.`
    )
    .join("\n");
  const sections = await Promise.all(
    sortedArticles.map(async (a) => {
      const raw = await readArticleBody(a.slug);
      return `## ${a.title}\n\n- URL: ${site.url}/articles/${a.slug}\n- Published: ${a.date}\n- Tags: ${a.tags.join(", ")}\n\n${raw.trim()}\n`;
    })
  );

  const studySections = await Promise.all(
    studies
      .filter((s) => projects.some((p) => p.slug === s.slug && p.caseStudy))
      .map(async (s) => {
        const raw = await readStudyBody(s.slug);
        return `## ${s.title}\n\n- URL: ${site.url}/projects/${s.slug}\n- Published: ${s.date}\n- Tags: ${s.tags.join(", ")}\n\n${raw.trim()}\n`;
      })
  );

  const answerSections = await Promise.all(
    answers.map(async (a) => {
      const raw = await readBody("answers", a.slug);
      return `## ${a.title}\n\n- URL: ${site.url}/answers/${a.slug}\n- Published: ${a.date}\n- Tags: ${a.tags.join(", ")}\n\n${raw.trim()}\n`;
    })
  );

  const demoSections = await Promise.all(
    analyticsWork
      .filter(
        (w) =>
          w.kind === "Public-data demo" ||
          w.kind === "Applied project" ||
          (w.kind === "Case study" && w.href.startsWith("/data-analytics/portfolio/")) ||
          w.kind === "Data note"
      )
      .map(async (w) => {
        // Data notes are indexed by title, URL, and summary instead of
        // embedding every full note body: with 900+ notes the file passed
        // the 20 MB limit for a prerendered ISR page. Each note keeps its
        // own page and its index line in llms.txt; articles, case studies,
        // answers, and portfolio demos below stay complete.
        if (w.kind === "Data note") {
          return `## ${w.name}\n\n- URL: ${site.url}${w.href}\n- Dataset: ${w.dataset ?? "see page"}\n- Summary: ${w.summary}\n`;
        }
        const path = w.href.startsWith("/data-analytics/portfolio/")
          ? "portfolio/" + w.slug
          : w.slug;
        const raw = await readBody("data-analytics", path);
        return `## ${w.name}\n\n- URL: ${site.url}${w.href}\n- Dataset: ${w.dataset ?? "see page"}\n\n${raw.trim()}\n`;
      })
  );

  const datasets = await getDatasets();
  const datasetSections = await Promise.all(
    datasets.map(async (d) => {
      const rows = await readDatasetRows(d, 6);
      const sample = rows.slice(1).map((row) => row.join(", ")).join("\n");
      return `## ${d.title}

- URL: ${site.url}/data/${d.id}
- Download: ${site.url}/data/download/${d.id}
- Source: ${d.source_title} (${d.source_url})
- Retrieved: ${d.retrieved_at}
- Unit: ${d.unit}
- Period: ${d.period_start} to ${d.period_end}
- Method: ${d.method_note}
- License: ${d.license_note}

${sample}
`;
    })
  );

  const body = `# ${site.name} — full content

> ${site.description}

Below is the complete content of the ${sortedArticles.length} curated articles, the published project case studies, the buyer-question answers, the portfolio demos, and the open datasets on the site, in markdown. Data notes are indexed by title and URL only, so this file stays servable as one document; open a note page for its full sourced text. The canonical page URLs are listed under each heading. The wider archive of templated drafts is not included.

## Data story categories

Each category archive lists only its own relevant notes, in a stable randomized order, with no pagination.

${dataStoryCategoryLines}

---

${[...sections, ...studySections, ...answerSections, ...demoSections, ...datasetSections].join("\n---\n\n")}
`;

  return body;
}

export async function GET() {
  const body = await buildLlmsFullText();
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

const cache = new Map<string, string>();

function readBody(kind: "articles" | "projects" | "data-analytics" | "answers", slug: string): Promise<string> {
  const key = `${kind}/${slug}`;
  const cached = cache.get(key);
  if (cached) return Promise.resolve(cached);

  return readFile(
    path.join(process.cwd(), "src", "content", kind, `${slug}.mdx`),
    "utf8"
  ).then((raw) => {
    // Strip frontmatter — LLMs get the prose only
    const body = matter(raw).content;
    cache.set(key, body);
    return body;
  });
}

function readArticleBody(slug: string): Promise<string> {
  return readBody("articles", slug);
}

function readStudyBody(slug: string): Promise<string> {
  return readBody("projects", slug);
}
