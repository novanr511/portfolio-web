import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { allStories } from "@/lib/data-stories";
import { featuredStories, storyItems } from "@/lib/data-story-curation";
import Image from "next/image";
import { StoryExplorer } from "@/components/story-explorer";
import { storyThumbs } from "@/lib/story-thumbs";

export const metadata: Metadata = {
  title: "All Data Stories",
  description:
    "Every cross-country comparison built from the site's sourced data notes, with a curated starting point and filters by topic and analytical approach.",
  alternates: { canonical: "/data-analytics/data-story/stories" },
  openGraph: {
    title: "All Data Stories: Rachmadwipa Novandri",
    description: "Every cross-country comparison built from sourced data notes.",
    url: "/data-analytics/data-story/stories",
  },
};

export default function AllStoriesPage() {
  const stories = allStories();
  const featured = featuredStories(stories);
  const items = storyItems(stories);

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <Link
          href="/data-analytics/data-story"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
        >
          <span aria-hidden>←</span> Data story archive
        </Link>
        <header className="mt-9">
          <p className="page-eyebrow">Archive</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">All Data Stories</h1>
          <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
            {stories.length} cross-country comparisons. Each one names its countries, its window and what it
            cannot claim.
          </p>
        </header>

        <section className="mt-12" aria-labelledby="start-here">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="page-eyebrow">Start here</p>
              <h2 id="start-here" className="mt-2 text-[22px] font-semibold tracking-tight text-foreground">
                Six stories, six different analytical moves
              </h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
                If you only have a minute, read these. Each shows a different way a number can be read the wrong
                way, and each states what it does not establish.
              </p>
            </div>
            <Link
              href="/data-analytics/portfolio"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-accent px-5 text-[13px] font-medium text-accent-contrast transition-colors hover:bg-accent-strong"
            >
              Data analyst portfolio <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ story, method }) => (
              <Link
                key={story.slug}
                href={"/data-analytics/data-story/" + story.slug}
                className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {storyThumbs[story.slug] && (
                  <Image src={storyThumbs[story.slug].src} alt={storyThumbs[story.slug].alt} width={800} height={450} className="mb-4 aspect-[16/9] w-full rounded-lg object-cover" />
                )}
                <p className="page-eyebrow">{method}</p>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
                  {story.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{story.description}</p>
                <span className="mt-auto pt-4 text-[11px] font-medium text-accent">{story.eyebrow}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-surface/60 p-6" aria-labelledby="about-sets">
          <p className="page-eyebrow">How these sets were built</p>
          <h2 id="about-sets" className="mt-2 text-[20px] font-semibold tracking-tight text-foreground">
            Why one story has 25 countries and another has 48
          </h2>
          <div className="mt-4 grid gap-4 text-[13.5px] leading-relaxed text-muted sm:grid-cols-2">
            <p>
              Each story starts from the data notes for one indicator. A country enters when its note has at least
              two numeric observations. That is the whole selection rule, so the count is the number of eligible
              notes, not all countries in the world.
            </p>
            <p>
              A paired story keeps only countries with both series, so the joined set can be smaller than either
              single-indicator set. Each country keeps its own first and latest year, so the columns are not one
              calendar snapshot.
            </p>
            <p>
              Every story names its source and defines its unit. The tables are descriptive. Two series are placed
              side by side to be compared, not to claim that one causes the other.
            </p>
            <p>
              The full method, definitions, seven caveats and the questions each story cannot answer are inside the
              story itself.
            </p>
          </div>
        </section>

        <section className="mt-14" aria-labelledby="browse-stories">
          <p className="page-eyebrow">Browse the archive</p>
          <h2 id="browse-stories" className="mt-2 text-[22px] font-semibold tracking-tight text-foreground">
            All {stories.length} stories
          </h2>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
            Filter by topic or analytical approach. Every card opens the full table, definitions, caveats and
            sources.
          </p>
          <div className="mt-6">
            <StoryExplorer items={items} />
          </div>
        </section>
      </div>
    </ViewTransition>
  );
}
