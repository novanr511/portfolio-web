import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { DataStoryCard } from "@/components/data-story-card";
import {
  dataStoryCategories,
  findDataStoryCategory,
  shuffledBySeed,
} from "@/lib/data-story-archive";
import { site } from "@/lib/site";
import { allStories, getStory } from "@/lib/data-stories";
import { StoryArticle, storyMetadata } from "@/components/story-article";

export const instant = false;

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return [
    ...dataStoryCategories().map((category) => ({ category: category.slug })),
    ...allStories().map((story) => ({ category: story.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const story = getStory(category);
  if (story) return storyMetadata(story);
  const entry = findDataStoryCategory(category);
  if (!entry) return {};

  const title = entry.domain + " Data Stories";
  const description =
    entry.items.length +
    " source-backed data notes about " +
    entry.domain.toLowerCase() +
    " by " +
    site.author.name +
    ". One category archive, no pagination.";
  const path = "/data-analytics/data-story/" + entry.slug;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      type: "website",
      title: title + ": " + site.name,
      description,
      url: path,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function DataStoryCategoryPage({ params }: Props) {
  const { category } = await params;
  const story = getStory(category);
  if (story) return <StoryArticle story={story} />;
  const entry = findDataStoryCategory(category);
  if (!entry) notFound();

  const items = shuffledBySeed(entry.items);
  const categories = dataStoryCategories();
  const canonical = site.url + "/data-analytics/data-story/" + entry.slug;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Data analytics", item: site.url + "/data-analytics" },
      { "@type": "ListItem", position: 2, name: "Data story archive", item: site.url + "/data-analytics/data-story" },
      { "@type": "ListItem", position: 3, name: entry.domain, item: canonical },
    ],
  };

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <Link
          href="/data-analytics/data-story"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
        >
          <span aria-hidden>←</span> Data story archive
        </Link>

        <header className="mt-9">
          <p className="page-eyebrow">Category archive</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">{entry.domain} data stories</h1>
          <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
            {items.length} data notes about {entry.domain.toLowerCase()}, each with reported values, derived
            calculations, and a primary source. Order is randomized from this same relevant set and stays stable
            between builds. No pagination.
          </p>
        </header>

        <nav className="mt-10 rounded-2xl border border-border bg-surface/60 p-5" aria-label="Other categories">
          <p className="page-eyebrow">Other categories</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((other) => (
              <Link
                key={other.slug}
                href={other.slug === entry.slug ? "#" : "/data-analytics/data-story/" + other.slug}
                className={
                  "inline-flex min-h-11 items-center rounded-full border px-4 text-[13px] font-medium " +
                  (other.slug === entry.slug
                    ? "border-accent bg-accent text-accent-contrast"
                    : "border-border text-foreground hover:text-accent")
                }
                aria-current={other.slug === entry.slug ? "page" : undefined}
              >
                {other.domain} ({other.items.length})
              </Link>
            ))}
          </div>
        </nav>

        <section className="mt-14" aria-label={entry.domain + " data notes"}>
          <h2 className="text-[20px] font-semibold text-foreground">{items.length} entries</h2>
          <p className="mt-2 text-[13px] text-muted">
            All notes in this category, ordered by a stable seeded shuffle.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((work, i) => <DataStoryCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>

        <p className="mt-12 text-[13px] text-muted">
          <Link href="/data-analytics/data-story" className="text-accent hover:underline">
            Back to the full data story archive
          </Link>
        </p>
      </div>
    </ViewTransition>
  );
}
