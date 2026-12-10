import type { MetadataRoute } from "next";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { analyticsWork } from "@/lib/data-analytics";
import { answers } from "@/lib/answers";
import { dataStoryCategories } from "@/lib/data-story-archive";
import { allStories } from "@/lib/data-stories";
import { getSortedArticles } from "@/lib/articles";
import { getProjectStudies } from "@/lib/project-studies";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { getDatasets } from "@/lib/data-library";

/**
 * Single source of truth: everything derives from `src/lib/*` data,
 * so adding an article or a new content type flows through here
 * automatically on the next build — no manual URL bookkeeping.
 */
function noteModifiedDates(): Map<string, Date> {
  const result = new Map<string, Date>();
  const docsDir = path.join(process.cwd(), "docs");
  for (const file of readdirSync(docsDir).filter((name) => /^data-note-batch-.*\.json$/.test(name))) {
    const batch = JSON.parse(readFileSync(path.join(docsDir, file), "utf8"));
    for (const article of batch.articles) {
      const value = String(article.updated || article.date || article.retrieved_at || "");
      if (value && !Number.isNaN(Date.parse(value))) result.set(article.slug, new Date(value));
    }
  }
  return result;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sortedArticles = await getSortedArticles();
  const noteModified = noteModifiedDates();
  const projectStudies = await getProjectStudies();

  // The site changes whenever the newest article changes
  const latestArticleDate = sortedArticles[0]
    ? new Date(sortedArticles[0].updated ?? sortedArticles[0].date)
    : new Date(site.year, 0, 1);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: site.url,
      lastModified: latestArticleDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/articles`,
      lastModified: latestArticleDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${site.url}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/data-analytics`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/data-analytics/data-story`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/data-analytics/data-story/stories`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/data-analytics/portfolio`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...[
      "retail-store-inventory",
      "subscription-churn-retention",
      "energy-access-brief",
      "consumer-price-brief",
      "extreme-poverty-brief",
      "data-library-reproducibility",
    ].map((slug) => ({
      url: `${site.url}/data-analytics/portfolio/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${site.url}/answers`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/data`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/links`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${site.url}/about`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${site.url}/privacy`,
      lastModified: new Date("2026-11-22"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const articlePages: MetadataRoute.Sitemap = sortedArticles.map((article) => ({
    url: `${site.url}/articles/${article.slug}`,
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  const studyPages: MetadataRoute.Sitemap = projectStudies
    .filter((study) => projects.some((p) => p.slug === study.slug && p.caseStudy))
    .map((study) => ({
      url: `${site.url}/projects/${study.slug}`,
      lastModified: new Date(study.updated ?? study.date),
      changeFrequency: "yearly",
      priority: 0.8,
    }));

  const analyticsPages: MetadataRoute.Sitemap = analyticsWork
    .filter(
      (work) =>
        work.kind === "Public-data demo" ||
        work.kind === "Applied project" ||
        work.kind === "Case study" ||
        work.kind === "Data note"
    )
    .map((work) => ({
      url: `${site.url}${work.href}`,
      lastModified: noteModified.get(work.slug) || new Date(String(site.year)),
      changeFrequency: "yearly",
      priority: 0.7,
    }));

  const datasets = await getDatasets();
  const datasetPages: MetadataRoute.Sitemap = datasets.map((dataset) => ({
    url: `${site.url}/data/${dataset.id}`,
    lastModified: new Date(dataset.retrieved_at),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const dataStoryCategoryPages: MetadataRoute.Sitemap = dataStoryCategories().map((category) => {
    const dates = category.items.map((item) => noteModified.get(item.slug)).filter((d): d is Date => Boolean(d)).sort((a, b) => a.getTime() - b.getTime());
    return {
      url: `${site.url}/data-analytics/data-story/${category.slug}`,
      lastModified: dates.at(-1),
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  const storyPages: MetadataRoute.Sitemap = allStories().map((story) => ({
    url: `${site.url}/data-analytics/data-story/${story.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const answerPages: MetadataRoute.Sitemap = answers.map((a) => ({
    url: `${site.url}/answers/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages, ...studyPages, ...analyticsPages, ...dataStoryCategoryPages, ...storyPages, ...answerPages, ...datasetPages];
}
