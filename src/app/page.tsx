import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { categorySlug, getSortedArticles } from "@/lib/articles";
import { site } from "@/lib/site";
import { allStories } from "@/lib/data-stories";
import { storyThumbs } from "@/lib/story-thumbs";
import { storyTopic } from "@/lib/data-story-curation";
import { analyticsWork } from "@/lib/data-analytics";
import { cacheLife } from "next/cache";
import { existsSync } from "fs";
import { join } from "path";

/** Article inventory is read from the filesystem at render time */
// Fully static: the cached content component prerenders at build time
// and is served from the CDN, so repeat visits cost no function CPU.

/** Home page JSON-LD: Person, WebSite identity lives in the root layout */
function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.author.penName,
        jobTitle: site.author.jobTitle,
        url: site.url,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jakarta",
          addressCountry: "ID",
        },
        sameAs: [site.social.github, site.social.linkedin],
      },
    ],
  };
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

async function HomeContent() {
  'use cache';
  cacheLife('hours');

  const articles = await getSortedArticles();
  const heroArticle = articles[0];
  const latestArticles = articles.slice(1, 6);
  const stories = allStories();
  const featuredStory = stories.find((s) => s.slug === "extreme-poverty-who-cut-it-fastest");
  const featuredStoryThumb = featuredStory ? storyThumbs[featuredStory.slug] : undefined;
  // The notes rail rolls automatically: a data note enters it when its scene
  // thumbnail exists in public/images/data-notes. The last four matching
  // registry entries are shown, so a newly published note with a thumbnail
  // replaces the oldest one in the rail without editing this file.
  const thumbNotes = analyticsWork.filter(
    (w) =>
      w.kind === "Data note" &&
      existsSync(join(process.cwd(), "public", "images", "data-notes", `${w.slug}-thumb.webp`))
  );
  const latestNotes = thumbNotes.slice(-4);
  const heroNote = latestNotes[2] ?? latestNotes[0];

  const topicCounts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) {
      topicCounts.set(tag, (topicCounts.get(tag) ?? 0) + 1);
    }
  }
  // Topics come only from tags on the curated articles, ranked by frequency.
  // No hand-injected topics: a tag with zero curated articles never appears.
  const topics = [...topicCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([tag, count]) => ({ tag, count }));

  const noteCount = analyticsWork.filter((w) => w.kind === "Data note").length;
  const desks = ["Economy", "Health", "Energy", "Demography"]
    .map((desk) => ({
      desk,
      items: stories.filter((s) => storyTopic(s) === desk).reverse().slice(0, 3),
    }))
    .filter((group) => group.items.length > 0);

  const stats = [
    { value: articles.length, label: "Articles", href: "/articles" },
    { value: stories.length, label: "Data stories", href: "/data-analytics/data-story/stories" },
    { value: noteCount, label: "Data notes", href: "/data-analytics/data-story" },
    { value: topicCounts.size, label: "Article topics", href: "/topics" },
  ];

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      {/* Masthead hero: institutional front page, one featured finding flanked by two latest items */}
      <section className="bg-surface text-foreground" aria-labelledby="home-heading">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 sm:pb-20 sm:pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Independent data publication
            </p>
            <p className="text-[12px] text-muted">
              By {site.author.name}, Jakarta
              {heroArticle ? ` · Latest update ${formatDate(heroArticle.date)}` : ""}
            </p>
          </div>

          <div className="mt-10 max-w-3xl">
            <h1 id="home-heading" className="font-serif text-[42px] leading-[1.05] sm:text-[60px]">
              Findings first. Sources attached.
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">
              Articles, data notes, and data stories built from named primary sources, with the
              period, unit, formula, and limits stated on the page so every number can be checked.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <form action="/search" method="get" className="flex min-w-0 flex-1 items-center gap-2 sm:max-w-sm" role="search">
                <label className="sr-only" htmlFor="home-search">Search articles, stories, and notes</label>
                <input
                  id="home-search"
                  name="q"
                  type="search"
                  placeholder="Search this publication..."
                  className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-[14px] text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button type="submit" className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-[14px] font-semibold text-accent-contrast transition-opacity hover:opacity-90">
                  Search
                </button>
              </form>
              <Link href="/methodology" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center text-[14px] font-medium text-foreground underline-offset-4 hover:text-foreground hover:underline">
                How the numbers are checked
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {heroNote && (
              <Reveal>
                <Link href={heroNote.href} transitionTypes={["nav-forward"]} className="group block h-full rounded-none border-t-2 border-border bg-surface p-5 transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-accent">
                  <Image src={`/images/data-notes/${heroNote.slug}-thumb.webp`} alt="Illustration of graduates in gowns holding blank diploma scrolls walking down university steps outside a classical university building with abstract chart shapes in the windows." width={800} height={450} sizes="(max-width: 1024px) 100vw, 360px" className="aspect-[16/9] w-full object-cover" />
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Data note | {heroNote.domain ?? heroNote.year}
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] leading-snug group-hover:text-accent">{heroNote.name}</h2>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">{heroNote.summary}</p>
                </Link>
              </Reveal>
            )}

            {featuredStory && featuredStoryThumb && (
              <Reveal delay={90}>
                <Link href={`/data-analytics/data-story/${featuredStory.slug}`} transitionTypes={["nav-forward"]} className="group block h-full border-t-2 border-accent bg-surface p-5 transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-accent">
                  <Image src={featuredStoryThumb.src} alt={featuredStoryThumb.alt} width={800} height={450} sizes="(max-width: 1024px) 100vw, 360px" className="aspect-[16/9] w-full object-cover" fetchPriority="high" />
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Data story | {featuredStory.eyebrow}
                  </p>
                  <h2 className="mt-2 font-serif text-[27px] leading-tight group-hover:text-accent">{featuredStory.h1}</h2>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">{featuredStory.description}</p>
                </Link>
              </Reveal>
            )}

            {heroArticle && (
              <Reveal delay={180}>
                <Link href={`/articles/${heroArticle.slug}`} transitionTypes={["nav-forward"]} className="group block h-full rounded-none border-t-2 border-border bg-surface p-5 transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-accent">
                  {heroArticle.image && (
                    <Image src={heroArticle.image} alt={heroArticle.imageAlt ?? ""} width={800} height={450} sizes="(max-width: 1024px) 100vw, 360px" className="aspect-[16/9] w-full object-cover" />
                  )}
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Article | {formatDate(heroArticle.date)}
                  </p>
                  <h2 className="mt-2 font-serif text-[22px] leading-snug group-hover:text-accent">{heroArticle.title}</h2>
                  <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">{heroArticle.description}</p>
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Topic strip: most covered article topics, counted live from the archive */}
      {topics.length > 0 && (
        <section className="border-b border-border" aria-label="Explore by topic">
          <div className="mx-auto flex max-w-6xl flex-wrap items-baseline gap-x-3 gap-y-2 px-6 py-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Explore by topic</span>
            {topics.map(({ tag, count }) => (
              <Link key={tag} href={`/articles/category/${categorySlug(tag)}`} transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-baseline gap-1.5 py-1 text-[14px] font-medium text-foreground hover:text-accent hover:underline">
                {tag}
                <span className="text-[12px] font-normal text-muted">{count}</span>
              </Link>
            ))}
            <Link href="/topics" transitionTypes={["nav-forward"]} className="ml-auto inline-flex min-h-11 items-center py-1 text-[13px] font-medium text-accent hover:underline">
              All topics A to Z
            </Link>
          </div>
        </section>
      )}

      {/* Latest findings: newest articles as a news rail */}
      <section className="border-b border-border" aria-labelledby="latest-heading">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="latest-heading" className="font-serif text-[30px] sm:text-[36px]">Latest findings</h2>
              <Link href="/articles" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                All articles
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {latestArticles.map((article, i) => (
              <Reveal key={article.slug} delay={i * 50}>
                <Link href={`/articles/${article.slug}`} transitionTypes={["nav-forward"]} className="group flex items-start gap-5 py-5 focus-visible:outline-2 focus-visible:outline-accent">
                  {article.image && (
                    <span className="hidden shrink-0 sm:block">
                      <Image src={article.image} alt={article.imageAlt ?? ""} width={320} height={180} sizes="160px" className="aspect-[16/9] w-40 object-cover" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                      Article | {formatDate(article.date)}
                    </span>
                    <span className="mt-1.5 block font-serif text-[21px] leading-snug group-hover:text-accent">{article.title}</span>
                    <span className="mt-1.5 line-clamp-2 block max-w-3xl text-[14px] leading-relaxed text-muted">{article.description}</span>
                    <span className="mt-2 block text-[12px] text-muted">{article.readingTime}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Data stories by desk */}
      {desks.map(({ desk, items }) => (
        <section key={desk} className="border-b border-border" aria-labelledby={`desk-${desk.toLowerCase()}-heading`}>
          <div className="mx-auto max-w-6xl px-6 py-12">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`desk-${desk.toLowerCase()}-heading`} className="font-serif text-[26px] sm:text-[30px]">{desk}</h2>
                <Link href="/data-analytics/data-story/stories" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                  All data stories
                </Link>
              </div>
            </Reveal>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {items.map((story, i) => {
                const thumb = storyThumbs[story.slug];
                return (
                  <Reveal key={story.slug} delay={i * 80}>
                    <Link href={`/data-analytics/data-story/${story.slug}`} transitionTypes={["nav-forward"]} className="group block h-full border-t-2 border-border bg-surface p-4 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-accent">
                      {thumb && <Image src={thumb.src} alt={thumb.alt} width={800} height={450} sizes="(max-width: 768px) 100vw, 360px" className="aspect-[16/9] w-full object-cover" loading="lazy" />}
                      <p className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Data story | {desk}</p>
                      <h3 className="mt-1.5 font-serif text-[19px] leading-snug group-hover:text-accent">{story.title}</h3>
                      <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-muted">{story.description}</p>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Latest data notes */}
      <section className="border-b border-border" aria-labelledby="notes-heading">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="notes-heading" className="font-serif text-[30px] sm:text-[36px]">Latest data notes</h2>
              <Link href="/data-analytics/data-story" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                Data note archive
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {latestNotes.map((note, i) => (
              <Reveal key={note.slug} delay={i * 70}>
                <Link href={note.href} transitionTypes={["nav-forward"]} className="group block h-full border-t-2 border-border bg-surface p-4 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-accent">
                  <Image src={`/images/data-notes/${note.slug}-thumb.webp`} alt="" width={800} height={450} sizes="(max-width: 1024px) 50vw, 280px" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                  <p className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Data note | {note.domain ?? note.year}</p>
                  <h3 className="mt-1.5 font-serif text-[18px] leading-snug group-hover:text-accent">{note.name}</h3>
                  <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-muted">{note.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Data library: live archive counts and utility links */}
      <section className="border-b border-border bg-surface/60" aria-labelledby="library-heading">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Data library</p>
              <h2 id="library-heading" className="mt-3 font-serif text-[30px] leading-tight sm:text-[36px]">One archive, counted live</h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-muted">
                Counts below are computed from the published archive at render time. Registered
                datasets can be downloaded from the <Link href="/data" transitionTypes={["nav-forward"]} className="font-medium text-accent hover:underline">data library</Link> so
                derived values in the notes can be recomputed.
              </p>
            </Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 60}>
                  <Link href={stat.href} transitionTypes={["nav-forward"]} className="block h-full bg-background p-5 transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent">
                    <span className="block font-serif text-[34px] leading-none">{stat.value}</span>
                    <span className="mt-2 block text-[12px] font-medium uppercase tracking-[0.12em] text-muted">{stat.label}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Method band: how every number can be checked */}
      <section className="border-b border-border" aria-labelledby="method-heading">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="method-heading" className="font-serif text-[30px] sm:text-[36px]">How every number can be checked</h2>
              <Link href="/methodology" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                Read the full method
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Named source", text: "Each note and story names the primary file or API behind its numbers, with the retrieval date on the page." },
              { title: "Period and unit", text: "Values keep the period and unit as published, so a rate is never quietly presented as a price level." },
              { title: "Formula shown", text: "Derived values show the calculation next to the result, and registered datasets can be downloaded and recomputed." },
              { title: "Limits stated", text: "Caveats, definitions, and questions the data cannot answer are part of the page, not footnotes after the claim." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="h-full border-t-2 border-border pt-4">
                  <h3 className="text-[15px] font-semibold">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Follow: RSS is the honest subscription channel on this site */}
      <section aria-labelledby="follow-heading">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Stay current</p>
            <h2 id="follow-heading" className="mt-3 font-serif text-[30px] leading-tight sm:text-[36px]">New findings, as they are published</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Articles, data notes, and data stories are added to the RSS feed when they are
              published. There is no newsletter list on this site, so the feed is the direct way
              to follow new work without an account.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/feed.xml" className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90">
                RSS feed
              </a>
              <Link href="/topics" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center rounded-full border border-border px-6 py-3 text-[14px] font-medium transition-colors hover:border-accent/40">
                Browse topics A to Z
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-2xl border border-border bg-surface/60 p-6">
              <h3 className="font-serif text-[20px]">About this publication</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Written and built by {site.author.name} in {site.location}. The analyst portfolio
                cases and web projects live under Projects; this front page collects the published
                findings first.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]">
                <Link href="/about" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center font-medium text-accent hover:underline">About</Link>
                <Link href="/data-analytics/portfolio" transitionTypes={["nav-forward"]} className="inline-flex min-h-11 items-center font-medium text-accent hover:underline">Analyst portfolio</Link>
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-accent hover:underline">LinkedIn</a>
                <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium text-accent hover:underline">GitHub</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </ViewTransition>
  );
}

export default function Home() {
  return <HomeContent />;
}
