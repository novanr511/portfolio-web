import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { analyticsWork } from "@/lib/data-analytics";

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

function ArchiveCard({ work, index }: { work: (typeof analyticsWork)[number]; index: number }) {
  return (
    <Reveal delay={(index % 12) * 30}>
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
  const domains = Array.from(new Set(notes.map((work) => work.domain ?? "Other"))).sort();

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
            {publicData.length} entries grouped by topic. One page, no pagination, every entry linked directly.
          </p>
        </header>

        <nav className="mt-10 rounded-2xl border border-border bg-surface/60 p-5" aria-label="Data story topics">
          <p className="page-eyebrow">Jump to a topic</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="#public-data-demos" className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent">Public-data demos ({demos.length})</a>
            {domains.map((domain) => {
              const count = notes.filter((work) => (work.domain ?? "Other") === domain).length;
              return (
                <a key={domain} href={"#" + anchor(domain)} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent">
                  {domain} ({count})
                </a>
              );
            })}
          </div>
        </nav>

        <section id="public-data-demos" className="mt-14 scroll-mt-20" aria-label="Public-data demos">
          <h2 className="text-[20px] font-semibold text-foreground">Public-data demos</h2>
          <p className="mt-2 text-[13px] text-muted">{demos.length} entries</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {demos.map((work, i) => <ArchiveCard key={work.slug} work={work} index={i} />)}
          </div>
        </section>

        {domains.map((domain) => {
          const items = notes.filter((work) => (work.domain ?? "Other") === domain);
          return (
            <section key={domain} id={anchor(domain)} className="mt-14 scroll-mt-20" aria-label={domain}>
              <h2 className="text-[20px] font-semibold text-foreground">{domain}</h2>
              <p className="mt-2 text-[13px] text-muted">{items.length} entries</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((work, i) => <ArchiveCard key={work.slug} work={work} index={i} />)}
              </div>
            </section>
          );
        })}
      </div>
    </ViewTransition>
  );
}
