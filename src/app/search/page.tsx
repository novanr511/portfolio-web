import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSortedArticles } from "@/lib/articles";
import { allStories } from "@/lib/data-stories";
import { analyticsWork } from "@/lib/data-analytics";

export const metadata: Metadata = {
  title: "Search",
  description: "Search articles, data stories, and data notes on novandri.com.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

function matches(haystack: string, tokens: string[]): boolean {
  const h = haystack.toLowerCase();
  return tokens.every((tok) => h.includes(tok));
}

async function SearchResults({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);

  const [articles, stories] = tokens.length
    ? await Promise.all([getSortedArticles(), Promise.resolve(allStories())])
    : [[], []];

  const articleHits = tokens.length
    ? articles.filter((a) => matches(`${a.title} ${a.description} ${a.tags.join(" ")}`, tokens))
    : [];
  const storyHits = tokens.length
    ? stories.filter((s) => matches(`${s.title} ${s.description} ${s.eyebrow}`, tokens))
    : [];
  const noteHits = tokens.length
    ? analyticsWork.filter((w) => matches(`${w.name} ${w.summary} ${w.dataset ?? ""} ${w.tags.join(" ")}`, tokens))
    : [];

  const total = articleHits.length + storyHits.length + noteHits.length;

  return (
    <>
      <form action="/search" method="get" className="flex max-w-xl items-center gap-2" role="search">
        <label className="sr-only" htmlFor="search-page-input">Search articles, data stories, and data notes</label>
        <input
          id="search-page-input"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Try salary, inflation, or poverty..."
          className="h-12 min-w-0 flex-1 rounded-full border border-border bg-background px-5 text-[15px] text-foreground placeholder:text-muted focus:border-accent/50 focus:outline-none"
        />
        <button type="submit" className="inline-flex h-12 items-center rounded-full bg-accent px-5 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90">
          Search
        </button>
      </form>

      {!query && (
        <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-muted">
          Search covers article titles and summaries, data story titles, and data note names. For browsing by subject,
          start from the <Link href="/topics" className="font-medium text-accent hover:underline">topics index</Link> instead.
        </p>
      )}

      {query && (
        <>
          <p aria-live="polite" className="mt-8 text-[13px] text-muted">
            {total} result{total === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
          </p>

          {articleHits.length > 0 && (
            <section className="mt-10" aria-label="Article results">
              <h2 className="text-[20px] font-semibold">Articles ({articleHits.length})</h2>
              <ul className="mt-4 space-y-3">
                {articleHits.slice(0, 30).map((a) => (
                  <li key={a.slug} className="border-b border-border pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Article | {a.date}</p>
                    <Link href={`/articles/${a.slug}`} className="mt-1 block text-[16px] font-medium leading-snug hover:text-accent hover:underline">
                      {a.title}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{a.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {storyHits.length > 0 && (
            <section className="mt-10" aria-label="Data story results">
              <h2 className="text-[20px] font-semibold">Data stories ({storyHits.length})</h2>
              <ul className="mt-4 space-y-3">
                {storyHits.slice(0, 30).map((s) => (
                  <li key={s.slug} className="border-b border-border pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Data story | {s.eyebrow}</p>
                    <Link href={`/data-analytics/data-story/${s.slug}`} className="mt-1 block text-[16px] font-medium leading-snug hover:text-accent hover:underline">
                      {s.title}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{s.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {noteHits.length > 0 && (
            <section className="mt-10" aria-label="Data note results">
              <h2 className="text-[20px] font-semibold">Data notes and demos ({noteHits.length})</h2>
              <ul className="mt-4 space-y-3">
                {noteHits.slice(0, 30).map((w) => (
                  <li key={w.slug} className="border-b border-border pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{w.kind} | {w.domain}</p>
                    <Link href={w.href} className="mt-1 block text-[16px] font-medium leading-snug hover:text-accent hover:underline">
                      {w.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{w.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {total === 0 && (
            <p className="mt-10 max-w-xl text-[15px] leading-relaxed text-muted">
              No titles or summaries matched every word. Try fewer words, or browse the{" "}
              <Link href="/topics" className="font-medium text-accent hover:underline">topics index</Link>.
            </p>
          )}
        </>
      )}
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
      <p className="page-eyebrow">Search</p>
      <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Search this site</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-[14px] text-muted">Loading results...</p>}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
