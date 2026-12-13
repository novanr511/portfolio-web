import { analyticsWork } from "@/lib/data-analytics";

export type ArchiveWork = (typeof analyticsWork)[number];

export type DataStoryCategory = {
  domain: string;
  slug: string;
  items: ArchiveWork[];
};

export function archiveSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function workDomains(work: ArchiveWork): string[] {
  if (work.domains?.length) return work.domains;
  return [work.domain ?? "Other"];
}

let categoriesCache: DataStoryCategory[] | null = null;

/** Categories come only from data notes in the data-story archive. */
export function dataStoryCategories(): DataStoryCategory[] {
  categoriesCache ??= (() => {
    const notes = analyticsWork.filter((work) => work.kind === "Data note");
    const domains = Array.from(new Set(notes.flatMap(workDomains))).sort();
    return domains.map((domain) => ({
      domain,
      slug: archiveSlug(domain),
      items: notes.filter((work) => workDomains(work).includes(domain)),
    }));
  })();
  return categoriesCache;
}

export function findDataStoryCategory(slug: string): DataStoryCategory | undefined {
  return dataStoryCategories().find((category) => category.slug === slug);
}

/** FNV-1a: a stable seeded shuffle. Same order every render, no hydration drift. */
function orderKey(slug: string): number {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i += 1) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function shuffledBySeed<T extends { slug: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => orderKey(a.slug) - orderKey(b.slug) || a.slug.localeCompare(b.slug));
}
