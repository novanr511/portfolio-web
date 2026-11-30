import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { analyticsWork } from "@/lib/data-analytics";

export const metadata: Metadata = {
  title: "Data Story Archive",
  description:
    "Every public-data demo and data note by Rachmadwipa Novandri in one archive, with sources, units, periods and downloadable figures.",
  alternates: { canonical: "/data-analytics/data-story" },
  openGraph: {
    title: "Data Story Archive: Rachmadwipa Novandri",
    description: "All public-data demos and data notes in one place.",
    url: "/data-analytics/data-story",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Story Archive: Rachmadwipa Novandri",
    description: "All public-data demos and data notes in one place.",
  },
};

function ArchiveCard({ work, index }: { work: (typeof analyticsWork)[number]; index: number }) {
  return (
    <Reveal delay={(index % 12) * 40}>
      <Link
        href={work.href}
        className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <p className="page-eyebrow">{work.kind}</p>
        <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
          {work.name}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">{work.summary}</p>
        {work.dataset && <p className="mt-2 text-[12px] leading-relaxed text-muted">{work.dataset}</p>}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {work.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-medium text-accent">{tag}</span>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}

export default function DataStoryArchivePage() {
  const publicData = analyticsWork.filter(
    (work) => work.kind === "Public-data demo" || work.kind === "Data note"
  );
  const demos = publicData.filter((work) => work.kind === "Public-data demo");
  const notes = publicData.filter((work) => work.kind === "Data note");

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
            Every public-data demo and data note in one page. {publicData.length} entries, no pagination.
          </p>
        </header>

        <section className="mt-12" aria-label="Public-data demos">
          <h2 className="text-[20px] font-semibold text-foreground">Public-data demos</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {demos.map((work, i) => <ArchiveCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>

        <section className="mt-14" aria-label="Data notes">
          <h2 className="text-[20px] font-semibold text-foreground">Data notes</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {notes.map((work, i) => <ArchiveCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>
      </div>
    </ViewTransition>
  );
}
