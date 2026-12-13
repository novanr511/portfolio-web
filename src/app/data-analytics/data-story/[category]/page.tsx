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

  const featured = items[0];
  const second = items[1];
  const rest = items.slice(2);

  const tagCounts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([tag]) => tag);

  const domainIntros: Record<string, string> = {
    Finance: "Notes on money, banking, prices, and public finance, built from official releases and datasets with the period and unit stated on each page.",
    Labour: "Notes on jobs, pay, and working conditions, built from official labour statistics with the population and period stated on each page.",
    Business: "Notes on firms, sectors, and business conditions, built from official releases and registers with the coverage stated on each page.",
    Markets: "Notes on market prices and activity, built from exchange and official series with the unit and period stated on each page.",
    Technology: "Notes on technology adoption and digital activity, built from official and primary sources with the definition stated on each page.",
    Health: "Notes on health outcomes and health systems, built from official and international sources with the population stated on each page.",
    Economy: "Notes on output, trade, and broader economic conditions, built from official national accounts and related primary series.",
    Energy: "Notes on energy production, access, and use, built from international and official series with the unit stated on each page.",
    Demography: "Notes on population size, structure, and change, built from census and international series with the reference date stated on each page.",
    Education: "Notes on schooling, learning, and skills, built from education statistics with the level and cohort stated on each page.",
  };
  const domainIntro =
    domainIntros[entry.domain] ??
    "Data notes about " + entry.domain.toLowerCase() + ", each built from a named primary source with reported values, derived calculations, and stated limits.";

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

      <section className="bg-neutral-950 text-neutral-50" aria-labelledby="topic-heading">
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
              <li><Link href="/" className="text-sky-300 hover:underline">Home</Link></li>
              <li aria-hidden className="text-neutral-500">›</li>
              <li><Link href="/data-analytics/data-story" className="text-sky-300 hover:underline">Data story archive</Link></li>
              <li aria-hidden className="text-neutral-500">›</li>
              <li aria-current="page" className="text-neutral-200">{entry.domain}</li>
            </ol>
          </nav>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">Data notes topic</p>
          <h1 id="topic-heading" className="mt-3 text-[42px] font-bold leading-none tracking-tight sm:text-[56px]">{entry.domain}</h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-neutral-300">{domainIntro}</p>
          <p className="mt-3 text-[13px] text-neutral-400">
            {items.length} data notes in this topic, each with reported values, derived calculations, and a primary source. Order is randomized from this same relevant set and stays stable between builds. No pagination.
          </p>

          {topTags.length > 0 && (
            <nav className="mt-8 flex flex-wrap gap-2" aria-label={"Common tags in " + entry.domain}>
              {topTags.map((tag) => (
                <Link
                  key={tag}
                  href={"/search?q=" + encodeURIComponent(tag)}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 py-2 text-[13px] font-medium text-neutral-100 transition-colors hover:border-sky-300 hover:text-sky-200"
                >
                  {tag}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        {featured && (
          <section className="mt-12 grid gap-10 lg:grid-cols-3" aria-label={"Featured " + entry.domain + " note"}>
            <Link
              href={featured.href}
              className="group block border-t-2 border-foreground pt-5 focus-visible:outline-2 focus-visible:outline-accent lg:col-span-2"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                Data note | {featured.domain ?? entry.domain} | {featured.year}
              </p>
              <h2 className="mt-3 font-serif text-[32px] leading-tight group-hover:text-accent sm:text-[40px]">{featured.name}</h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{featured.summary}</p>
              {featured.dataset && <p className="mt-3 text-[13px] text-muted">{featured.dataset}</p>}
              <span className="mt-5 inline-flex items-center gap-1 text-[14px] font-medium text-accent">
                Read the note <span aria-hidden>→</span>
              </span>
            </Link>

            {second && (
              <Link
                href={second.href}
                className="group block border-t-2 border-border pt-5 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Data note | {second.domain ?? entry.domain} | {second.year}
                </p>
                <h2 className="mt-3 font-serif text-[24px] leading-snug group-hover:text-accent">{second.name}</h2>
                <p className="mt-3 line-clamp-5 text-[14px] leading-relaxed text-muted">{second.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-medium text-accent">
                  Read the note <span aria-hidden>→</span>
                </span>
              </Link>
            )}
          </section>
        )}

        <section className="mt-14 rounded-2xl border border-border bg-surface/60 p-6" aria-label={"Follow new " + entry.domain + " notes"}>
          <h2 className="font-serif text-[22px]">Follow new {entry.domain} notes</h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
            New notes in this topic are added to the RSS feed when published. Search covers titles,
            summaries, and tags across the archive if you are looking for a specific measure.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/feed.xml" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90">RSS feed</a>
            <Link href={"/search?q=" + encodeURIComponent(entry.domain)} className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-5 py-2.5 text-[14px] font-medium transition-colors hover:border-accent/40">Search this topic</Link>
            <Link href="/methodology" className="inline-flex min-h-11 items-center px-2 text-[14px] font-medium text-accent hover:underline">How notes are checked</Link>
          </div>
        </section>

        <section className="mt-14" aria-label={entry.domain + " data notes"}>
          <h2 className="font-serif text-[28px]">More {entry.domain} notes</h2>
          <p className="mt-2 text-[13px] text-muted">
            All remaining notes in this category, ordered by a stable seeded shuffle.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((work, i) => <DataStoryCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>

        <nav className="mt-16 border-t border-border pt-8" aria-label="Other categories">
          <p className="page-eyebrow">Refine your selection</p>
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
          <p className="mt-8 text-[13px] text-muted">
            <Link href="/data-analytics/data-story" className="text-accent hover:underline">
              Back to the full data story archive
            </Link>
          </p>
        </nav>
      </div>
    </ViewTransition>
  );
}
