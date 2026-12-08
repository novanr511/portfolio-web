import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { DataStoryCard } from "@/components/data-story-card";
import { analyticsWork } from "@/lib/data-analytics";
import { dataStoryCategories } from "@/lib/data-story-archive";
import { allStories } from "@/lib/data-stories";

export const metadata: Metadata = {
  title: "Data Story Archive",
  description:
    "Every public-data demo and data note by Rachmadwipa Novandri in one archive, grouped by topic with no pagination.",
  alternates: { canonical: "/data-analytics/data-story" },
  openGraph: {
    title: "Data Story Archive: Rachmadwipa Novandri",
    description: "All public-data demos and data notes in one place, grouped by topic.",
    url: "/data-analytics/data-story",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Story Archive: Rachmadwipa Novandri",
    description: "All public-data demos and data notes in one place, grouped by topic.",
  },
};

function anchor(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function DataStoryArchivePage() {
  const publicData = analyticsWork.filter(
    (work) => work.kind === "Public-data demo" || work.kind === "Data note"
  );
  const demos = publicData.filter((work) => work.kind === "Public-data demo");
  const categories = dataStoryCategories();
  const stories = allStories();

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-14 sm:pt-20">
        <Link
          href="/data-analytics"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
        >
          <span aria-hidden>←</span> Data analytics
        </Link>
        <header className="mt-9">
          <p className="page-eyebrow">Archive</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Data Story Archive</h1>
          <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
            {publicData.length} entries grouped by topic. Open a category for its own archive page. No pagination.
          </p>
        </header>

        <nav className="mt-10 rounded-2xl border border-border bg-surface/60 p-5" aria-label="Data story topics">
          <p className="page-eyebrow">Jump to a topic</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="#data-stories" className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent">Data stories ({stories.length})</a>
            <a href="#public-data-demos" className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent">Public-data demos ({demos.length})</a>
            {categories.map((category) => (
              <a key={category.slug} href={"#" + anchor(category.domain)} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent">
                {category.domain} ({category.items.length})
              </a>
            ))}
          </div>
        </nav>

        <section id="data-stories" className="mt-14 scroll-mt-20" aria-label="Data stories">
          <h2 className="text-[20px] font-semibold text-foreground">Data stories</h2>
          <p className="mt-2 text-[13px] text-muted">
            {Math.min(8, stories.length)} of {stories.length} cross-country comparisons built from the notes below.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stories.slice(0, 8).map((story) => (
              <Link
                key={story.slug}
                href={"/data-analytics/data-story/" + story.slug}
                className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <p className="page-eyebrow">{story.eyebrow}</p>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
                  {story.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{story.description}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[13px]">
            <Link href="/data-analytics/data-story/stories" className="font-medium text-accent hover:underline">
              View all {stories.length} data stories →
            </Link>
          </p>
        </section>

        <section id="public-data-demos" className="mt-14 scroll-mt-20" aria-label="Public-data demos">
          <h2 className="text-[20px] font-semibold text-foreground">Public-data demos</h2>
          <p className="mt-2 text-[13px] text-muted">{demos.length} entries</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {demos.map((work, i) => <DataStoryCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>

        {categories.map((category) => (
          <section key={category.slug} id={anchor(category.domain)} className="mt-14 scroll-mt-20" aria-label={category.domain}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[20px] font-semibold text-foreground">
                <Link href={"/data-analytics/data-story/" + category.slug} className="hover:text-accent">
                  {category.domain}
                </Link>
              </h2>
              <Link href={"/data-analytics/data-story/" + category.slug} className="text-[13px] font-medium text-accent hover:underline">
                View all {category.items.length} →
              </Link>
            </div>
            <p className="mt-2 text-[13px] text-muted">{Math.min(8, category.items.length)} of {category.items.length} entries shown</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {category.items.slice(0, 8).map((work, i) => <DataStoryCard key={work.slug} work={work} index={i} />)}
            </div>
          </section>
        ))}
      </div>
    </ViewTransition>
  );
}
