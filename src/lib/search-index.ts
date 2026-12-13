import { cacheLife } from "next/cache";
import { getSortedArticles } from "./articles";
import { allStories } from "./data-stories";
import { analyticsWork } from "./data-analytics";

export type SearchIndexArticle = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  date: string;
};

export type SearchIndexStory = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
};

export type SearchIndexNote = {
  slug: string;
  name: string;
  summary: string;
  dataset?: string;
  tags: string[];
  href: string;
  kind: string;
  domain?: string;
};

export type SearchIndex = {
  articles: SearchIndexArticle[];
  stories: SearchIndexStory[];
  notes: SearchIndexNote[];
};

/**
 * Compact search index built once and cached for days. The search page
 * fetches it as a static JSON document and filters in the browser, so a
 * search costs no server function time. Field selection mirrors exactly
 * what the server-side search used to match and render.
 */
async function buildSearchIndex(): Promise<SearchIndex> {
  "use cache";
  cacheLife('hours');

  const articles = await getSortedArticles();
  return {
    articles: articles.map((a) => ({
      slug: a.slug,
      title: a.title,
      description: a.description,
      tags: a.tags,
      date: a.date,
    })),
    stories: allStories().map((s) => ({
      slug: s.slug,
      title: s.title,
      description: s.description,
      eyebrow: s.eyebrow,
    })),
    notes: analyticsWork.map((w) => ({
      slug: w.slug,
      name: w.name,
      summary: w.summary,
      dataset: w.dataset,
      tags: w.tags,
      href: w.href,
      kind: w.kind,
      domain: w.domain,
    })),
  };
}

export async function getSearchIndex(): Promise<SearchIndex> {
  return buildSearchIndex();
}
