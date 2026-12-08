import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { allStories } from "@/lib/data-stories";

export const metadata: Metadata = {
  title: "All Data Stories",
  description:
    "Every cross-country comparison built from the site's sourced data notes, in one list.",
  alternates: { canonical: "/data-analytics/data-story/stories" },
  openGraph: {
    title: "All Data Stories: Rachmadwipa Novandri",
    description: "Every cross-country comparison built from sourced data notes.",
    url: "/data-analytics/data-story/stories",
  },
};

export default function AllStoriesPage() {
  const stories = allStories();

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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stories.map((story) => (
            <Link
              key={story.slug}
              href={"/data-analytics/data-story/" + story.slug}
              className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <p className="page-eyebrow">{story.eyebrow}</p>
              <h2 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
                {story.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{story.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
