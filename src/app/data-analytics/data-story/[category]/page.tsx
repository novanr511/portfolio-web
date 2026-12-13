import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { existsSync } from "fs";
import { join } from "path";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { ViewTransition } from "react";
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
  if (story) return <StoryContent slug={category} />;
  const entry = findDataStoryCategory(category);
  if (!entry) notFound();
  return <ArchiveContent slug={entry.slug} />;
}

async function ArchiveContent({ slug }: { slug: string }) {
  'use cache';
  cacheLife('hours');

  const entry = findDataStoryCategory(slug);
  if (!entry) return null;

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
  const third = items[2];
  const listRows = items.slice(3, 13);
  const archiveRest = items.slice(13);

  const tagCounts = new Map<string, number>();
  for (const item of items) {
    for (const tag of item.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const bucketDefs: { label: string; keywords: string[] }[] = [
    { label: "Banking", keywords: ["bank"] },
    { label: "Credit", keywords: ["credit"] },
    { label: "Lending", keywords: ["lending"] },
    { label: "Interest", keywords: ["interest"] },
    { label: "Reserves", keywords: ["reserves"] },
    { label: "Money", keywords: ["money"] },
    { label: "GDP", keywords: ["gdp"] },
    { label: "Trade", keywords: ["trade"] },
    { label: "Debt", keywords: ["debt"] },
    { label: "Tax and revenue", keywords: ["tax", "revenue"] },
    { label: "Prices", keywords: ["price", "inflation"] },
    { label: "Poverty", keywords: ["poverty"] },
    { label: "Health", keywords: ["health", "mortality"] },
    { label: "Education", keywords: ["education", "schooling", "learning"] },
    { label: "Work", keywords: ["employment", "labour", "labor"] },
    { label: "Energy", keywords: ["energy", "electricity"] },
    { label: "Climate", keywords: ["climate"] },
    { label: "Population", keywords: ["population", "fertility", "urban"] },
    { label: "Digital", keywords: ["internet", "digital", "mobile"] },
  ];
  const buckets = bucketDefs
    .map((def) => ({
      ...def,
      count: items.filter((item) => {
        const hay = (item.name + " " + item.summary + " " + (item.dataset ?? "") + " " + item.tags.join(" ")).toLowerCase();
        return def.keywords.some((k) => hay.includes(k));
      }).length,
    }))
    .filter((b) => b.count >= 3)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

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

  const otherTopics = categories
    .filter((c) => c.slug !== entry.slug)
    .sort((a, b) => b.items.length - a.items.length)
    .slice(0, 4);

  // Card thumbnail: the scene illustration when the note has one, otherwise
  // the note's own chart, shown whole so its labels and source line stay readable.
  const thumbFor = (work: (typeof items)[number]) =>
    existsSync(join(process.cwd(), "public", "images", "data-notes", `${work.slug}-thumb.webp`))
      ? { src: `/images/data-notes/${work.slug}-thumb.webp`, framed: false }
      : { src: `/images/data-notes/${work.slug}-1.webp`, framed: true };

  const Thumb = ({ work, sizes, eager }: { work: (typeof items)[number]; sizes: string; eager?: boolean }) => {
    const thumb = thumbFor(work);
    return (
      <span className={thumb.framed ? "block overflow-hidden rounded-md bg-white p-2.5" : "block overflow-hidden rounded-md"}>
        <Image
          src={thumb.src}
          alt={"Chart from the data note: " + work.name}
          width={800}
          height={450}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className={thumb.framed ? "aspect-[16/9] w-full object-contain" : "aspect-[16/9] w-full object-cover"}
        />
      </span>
    );
  };

  const eyebrowFor = (work: (typeof items)[number]) =>
    "Data note | " + (work.domain ?? entry.domain) + " | " + work.year;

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

      <div className="bg-background text-foreground">
        <section className="mx-auto max-w-6xl px-6 pb-12 pt-10" aria-labelledby="topic-heading">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
              <li><Link href="/" className="text-accent hover:underline">Home</Link></li>
              <li aria-hidden className="text-muted">›</li>
              <li><Link href="/data-analytics/data-story" className="text-accent hover:underline">Data story archive</Link></li>
              <li aria-hidden className="text-muted">›</li>
              <li aria-current="page" className="text-foreground">{entry.domain}</li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Data notes topic</p>
              <h1 id="topic-heading" className="mt-3 text-[44px] font-bold leading-none tracking-tight text-foreground sm:text-[60px]">{entry.domain}</h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">{domainIntro}</p>
              <p className="mt-3 text-[13.5px] text-muted">
                Showing all {items.length} notes in this topic, each with reported values, derived calculations, and a primary source.
              </p>
            </div>
            <form action="/search" method="get" role="search" className="lg:justify-self-end">
              <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted" htmlFor="topic-search">Search within this topic</label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="topic-search"
                  name="q"
                  type="search"
                  placeholder={"Search " + entry.domain.toLowerCase() + " notes..."}
                  className="h-11 min-w-0 flex-1 rounded-md border border-border bg-background px-4 text-[14px] text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent lg:w-64 lg:flex-none"
                />
                <button type="submit" className="inline-flex h-11 items-center rounded-md bg-accent px-4 text-[14px] font-semibold text-accent-contrast transition-opacity hover:opacity-90">
                  Search
                </button>
              </div>
              <p className="mt-2 text-[12px] text-muted">Try a measure, a country, or a source name.</p>
            </form>
          </div>

          {buckets.length > 0 && (
            <nav className="mt-9 flex flex-wrap gap-2 border-y border-border py-5" aria-label={"Subtopics within " + entry.domain}>
              {buckets.map((bucket) => (
                <Link
                  key={bucket.label}
                  href={"/search?q=" + encodeURIComponent(bucket.keywords[0])}
                  className="inline-flex min-h-11 items-baseline gap-1.5 rounded-full border border-border px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {bucket.label}
                  <span className="text-[11.5px] text-muted">{bucket.count}</span>
                </Link>
              ))}
            </nav>
          )}

          <dl className="mt-6 grid grid-cols-3 gap-6">
            {[
              { value: items.length, label: "Notes in this topic" },
              { value: buckets.length, label: "Subtopics indexed" },
              { value: tagCounts.size, label: "Tags indexed" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="order-2 mt-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
                <dd className="font-serif text-[30px] leading-none text-foreground">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mx-auto max-w-6xl px-6 pb-24">
          {featured && (
            <section className="grid gap-10 border-t border-border pt-10 lg:grid-cols-3" aria-label={"Featured " + entry.domain + " notes"}>
              <Link href={featured.href} className="group block focus-visible:outline-2 focus-visible:outline-accent lg:col-span-2">
                <div className="mb-6"><Thumb work={featured} eager sizes="(max-width: 1024px) 100vw, 760px" /></div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{eyebrowFor(featured)}</p>
                <h2 className="mt-3 font-serif text-[34px] leading-tight text-foreground group-hover:text-accent sm:text-[44px]">{featured.name}</h2>
                <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{featured.summary}</p>
                {featured.dataset && <p className="mt-3 text-[13px] text-muted">{featured.dataset}</p>}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted">{tag}</span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-[14px] font-medium text-accent">
                  Read the note <span aria-hidden>→</span>
                </span>
              </Link>

              <div className="flex flex-col">
                {[second, third].filter(Boolean).map((work) => (
                  <Link key={work.slug} href={work.href} className="group flex items-start gap-4 border-t border-border py-6 first:border-t-0 first:pt-0 focus-visible:outline-2 focus-visible:outline-accent">
                    <span className="hidden w-36 shrink-0 sm:block"><Thumb work={work} sizes="160px" /></span>
                    <span className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{eyebrowFor(work)}</p>
                    <h3 className="mt-2 font-serif text-[24px] leading-snug text-foreground group-hover:text-accent">{work.name}</h3>
                    <p className="mt-3 line-clamp-4 text-[14px] leading-relaxed text-muted">{work.summary}</p>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-12 grid gap-6 border border-border bg-surface p-6 sm:p-7 lg:grid-cols-[1.3fr_1fr] lg:items-center" aria-label={"Follow new " + entry.domain + " notes"}>
            <div>
              <h2 className="font-serif text-[24px] text-foreground">Follow new {entry.domain} findings</h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
                New notes are added to the RSS feed when published. Search covers titles, summaries,
                and tags across the archive when you need one specific measure.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <a href="/feed.xml" className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2.5 text-[14px] font-semibold text-accent-contrast transition-opacity hover:opacity-90">RSS feed</a>
              <Link href="/methodology" className="inline-flex min-h-11 items-center px-1 text-[14px] font-medium text-accent hover:underline">How notes are checked</Link>
            </div>
          </section>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
            <section aria-label={"All " + entry.domain + " notes"}>
              <h2 className="text-[26px] font-bold tracking-tight text-foreground">All {entry.domain} notes</h2>
              <p className="mt-2 text-[13.5px] text-muted">
                Showing all {items.length} notes. Ordered by a stable seeded shuffle, the same order on every visit.
              </p>

              <div className="mt-4">
                {listRows.map((work, i) => (
                  <Link key={work.slug} href={work.href} className="group flex items-start gap-5 border-t border-border py-6 focus-visible:outline-2 focus-visible:outline-accent">
                    <span className="hidden w-40 shrink-0 sm:block"><Thumb work={work} sizes="160px" /></span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{eyebrowFor(work)}</span>
                      <span className="mt-2 block font-serif text-[25px] leading-snug text-foreground group-hover:text-accent">{work.name}</span>
                      <span className="mt-2 line-clamp-2 block max-w-3xl text-[14.5px] leading-relaxed text-muted">{work.summary}</span>
                      <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted">
                        {work.dataset && <span>{work.dataset}</span>}
                        {work.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              {archiveRest.length > 0 && (
                <>
                  <h3 className="mt-12 font-serif text-[22px] text-foreground">The full {entry.domain} archive</h3>
                  <p className="mt-2 text-[13px] text-muted">Every remaining note in this topic, in the same stable order.</p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {archiveRest.map((work) => (
                      <Link key={work.slug} href={work.href} className="group block h-full overflow-hidden border border-border bg-surface transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-accent">
                        <Thumb work={work} sizes="(max-width: 640px) 100vw, 400px" />
                        <span className="block p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{eyebrowFor(work)}</p>
                        <h4 className="mt-2 font-serif text-[19px] leading-snug text-foreground group-hover:text-accent">{work.name}</h4>
                        <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{work.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {work.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="rounded-full border border-border px-2 py-0.5 text-[10.5px] font-medium text-muted">{tag}</span>
                          ))}
                        </div>
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </section>

            <aside aria-label={"Refine " + entry.domain} className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-border bg-surface p-5">
                <h2 className="bg-surface px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground">Refine your selection</h2>

                {buckets.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Subtopics</h3>
                    <ul className="mt-3 space-y-1">
                      {buckets.map((bucket) => (
                        <li key={bucket.label}>
                          <Link href={"/search?q=" + encodeURIComponent(bucket.keywords[0])} className="flex min-h-11 items-center justify-between gap-3 py-1 text-[14px] text-foreground hover:text-accent hover:underline">
                            <span>{bucket.label}</span>
                            <span className="text-[12px] text-muted">({bucket.count})</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {topTags.length > 0 && (
                  <div className="mt-6 border-t border-border pt-5">
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Sources and tags</h3>
                    <ul className="mt-3 space-y-1">
                      {topTags.map(([tag, count]) => (
                        <li key={tag}>
                          <Link href={"/search?q=" + encodeURIComponent(tag)} className="flex min-h-11 items-center justify-between gap-3 py-1 text-[14px] text-foreground hover:text-accent hover:underline">
                            <span>{tag}</span>
                            <span className="text-[12px] text-muted">({count})</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 border-t border-border pt-5">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Other topics</h3>
                  <ul className="mt-3 space-y-1">
                    {categories.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={other.slug === entry.slug ? "#" : "/data-analytics/data-story/" + other.slug}
                          aria-current={other.slug === entry.slug ? "page" : undefined}
                          className={
                            "flex min-h-11 items-center justify-between gap-3 py-1 text-[14px] hover:underline " +
                            (other.slug === entry.slug ? "font-semibold text-accent" : "text-foreground hover:text-accent")
                          }
                        >
                          <span>{other.domain}</span>
                          <span className="text-[12px] text-muted">({other.items.length})</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-4 px-1 text-[12.5px] leading-relaxed text-muted">
                Subtopic and source counts are computed from the titles, summaries, and tags of the
                notes in this topic. Selecting one opens the site search with that term.
              </p>
            </aside>
          </div>

          {otherTopics.length > 0 && (
            <section className="mt-16 border-t border-border pt-10" aria-label="Other topics in the archive">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-[28px] text-foreground">Keep exploring</h2>
                <Link href="/data-analytics/data-story" className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                  Full data story archive
                </Link>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {otherTopics.map((other) => (
                  <Link key={other.slug} href={"/data-analytics/data-story/" + other.slug} className="group block h-full border-t-2 border-border pt-4 focus-visible:outline-2 focus-visible:outline-accent">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Data notes topic</p>
                    <h3 className="mt-2 font-serif text-[22px] text-foreground group-hover:text-accent">{other.domain}</h3>
                    <p className="mt-2 text-[13px] text-muted">{other.items.length} notes with named primary sources.</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </ViewTransition>
  );
}

async function StoryContent({ slug }: { slug: string }) {
  'use cache';
  cacheLife('hours');

  const story = getStory(slug);
  if (!story) return null;
  return <StoryArticle story={story} />;
}
