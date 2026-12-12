import { cacheLife } from "next/cache";
import { analyticsWork } from "@/lib/data-analytics";
import { answers } from "@/lib/answers";
import { dataStoryCategories } from "@/lib/data-story-archive";
import { getSortedArticles } from "@/lib/articles";
import { getProjectStudies } from "@/lib/project-studies";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { getDatasets } from "@/lib/data-library";

/**
 * llms.txt (https://llmstxt.org) — a short, curated, machine-readable index of
 * the site for LLMs and AI answer engines. Generated from the same data
 * sources as the pages, so it stays in sync automatically. getSortedArticles()
 * returns only the curated allowlist, so this index lists the pieces that are
 * actually published rather than every file in the archive.
 */
async function buildLlmsText(): Promise<string> {
  'use cache';
  cacheLife('days');
  const sortedArticles = await getSortedArticles();
  const studies = await getProjectStudies();
  const articleLines = sortedArticles
    .map(
      (a) =>
        `- [${a.title}](${site.url}/articles/${a.slug}): ${a.description} (${formatDate(
          a.date
        )}, ${a.readingTime})`
    )
    .join("\n");

  const projectLines = projects
    .map((p) => {
      const study = p.caseStudy
        ? studies.find((s) => s.slug === p.slug)
        : undefined;
      const title = study
        ? `[${study.title}](${site.url}/projects/${p.slug})`
        : p.name;
      return `- ${title} — ${p.tagline}. ${p.description} (Tech: ${p.tags.join(", ")})${study ? ` (${study.readingTime})` : ""}`;
    })
    .join("\n");

  const datasets = await getDatasets();
  const dataLines = datasets
    .map((d) => `- [${d.title}](${site.url}/data/${d.id}): ${d.source_title}. ${d.period_start} to ${d.period_end}. ${d.unit}.`)
    .join("\n");

  const dataSection = `## Open data library

Free, source-backed datasets with downloads. Each entry states source, unit, period and retrieval date.

${dataLines}
`;

  const categories = dataStoryCategories();
  const dataStoryCategoryLines = categories
    .map(
      (c) =>
        `- [${c.domain} data stories](${site.url}/data-analytics/data-story/${c.slug}): ${c.items.length} source-backed data notes about ${c.domain.toLowerCase()}.`
    )
    .join("\n");

  const answerSection = `## Buyer question answers

Nine pages that answer the questions buyers asked in the 2026-12-01 AEO audit. Each answers first, links to evidence on this site, and states what the evidence does not prove.

${answers.map((a) => `- [${a.title}](${site.url}/answers/${a.slug}): ${a.description}`).join("\n")}

`;

  const portfolioSection = `## Data analyst portfolio

Seven selected case studies for data analyst roles. Each states a business question, a reproducible method, a decision, and an impact frame without inventing a client or a business result.

- [Retail store inventory review](${site.url}/data-analytics/portfolio/retail-store-inventory): store level stock cover, velocity bands and a low coverage review queue, with a live Excel workbook and SQL queries.
- [Subscription churn and retention](${site.url}/data-analytics/portfolio/subscription-churn-retention): auto-renew, plan length and tenure against churn, revenue concentration, and a user-level model check.
- [Olist delivery risk](${site.url}/data-analytics/olist-delivery-risk): SQL analysis of 99,441 orders and the five states holding 68.88% of late-delivery GMV.
- [Electricity access brief](${site.url}/data-analytics/portfolio/energy-access-brief): nine countries, eight annual observations, and where access stalled.
- [Consumer price inflation brief](${site.url}/data-analytics/portfolio/consumer-price-brief): peak-to-latest inflation across nine economies.
- [Extreme poverty brief](${site.url}/data-analytics/portfolio/extreme-poverty-brief): sustained decline versus flat or reversed series.
- [Reproducible data library](${site.url}/data-analytics/portfolio/data-library-reproducibility): 900 notes and graphics regenerated from batch manifests.

`;

  const dataStoryCategorySection = `## Data story categories

Each category has its own archive page under /data-analytics/data-story. It contains only the notes relevant to that category, in a stable randomized order, with no pagination.

${dataStoryCategoryLines}
`;

  const analyticsLines = analyticsWork
    .map((w) => `- [${w.name}](${site.url}${w.href}): ${w.summary} (Tech: ${w.tags.join(", ")})`)
    .join("\n");

  const analyticsSection = `## Data analytics

Documented projects and reproducible public-data demos. Each linked page states its sources and limitations.

${analyticsLines}
`;

  const projectsSection = projects.length
    ? `## Projects

Selected work spanning the web stack and the AI stack:

${projectLines}
`
    : "";

  const body = `# ${site.name}

> ${site.description}

${site.author.name} is a web developer and SEO specialist based in ${site.location}, with years of WordPress and search-engine work, now building with Next.js and applying data science and AI to real problems. This is a curated technical portfolio and blog: ${sortedArticles.length} in-depth articles on technical SEO, AI search, applied AI and machine learning, each kept because it documents first-hand work or a sourced result. The archive of templated drafts is deliberately not published here. All content is in English and free to read.

## Principles

Every figure on this site names its source. When a dataset is synthetic or simulated, the page says so in the first paragraph. When a number is calculated here, the formula is on the page. Each page states what its data cannot prove and would change its reading if the evidence changed. Unsupported claims are withdrawn rather than softened. Corrections are dated on the page where they happen.

## Articles

A curated set of ${sortedArticles.length} research-backed articles on technical SEO, AI search, retrieval-augmented generation, model evaluation, and the measurement work behind the projects. This is a set of pieces worth reading, not a count of everything ever written.

${articleLines}

${projectsSection}${analyticsSection}${answerSection}${portfolioSection}${dataStoryCategorySection}${dataSection}## Pages

- [Home](${site.url}): profile, latest articles, and highlighted projects
- [Articles](${site.url}/articles): all ${sortedArticles.length} curated articles
- [Projects](${site.url}/projects): ${projects.length ? "published project case studies" : "case studies in progress; no project entries are published yet"}
- [Data analytics](${site.url}/data-analytics): documented projects and public-data demos
- [Data story archive](${site.url}/data-analytics/data-story): all public-data demos and data notes grouped by topic, with a separate archive page for each category
- [Data analyst portfolio](${site.url}/data-analytics/portfolio): selected case studies with business question, method, decision, and impact framing
- [Answers](${site.url}/answers): direct answers to buyer questions about web development, technical SEO and data analysis work
- [Open data library](${site.url}/data): free source-backed datasets with downloads
- [Links](${site.url}/links): the Pindah Karir channel and the Urunan untuk Hutan fundraiser
- [About](${site.url}/about): bio, focus areas, and contact
- [RSS feed](${site.url}/feed.xml): subscribe to new articles
- [Full content for LLMs](${site.url}/llms-full.txt): complete article content in plain markdown

## Contact

- LinkedIn: ${site.social.linkedin}
- GitHub: ${site.social.github}
`;

  return body;
}

export async function GET() {
  const body = await buildLlmsText();
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
