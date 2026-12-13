import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { ArticleSearch } from "@/components/article-search";
import { CategoryScroller } from "@/components/category-scroller";
import { getSortedArticles, categorySlug } from "@/lib/articles";
import { site } from "@/lib/site";
import { cacheLife } from "next/cache";

/** Article inventory is read from the filesystem at build time; the list is stable for crawlers. */
// Fully static: the cached content component prerenders at build time
// and is served from the CDN, so repeat visits cost no function CPU.

const startHereSlugs = [
  "http-priority-header-what-priority-signals-actually-do",
  "conformal-prediction-and-prediction-intervals",
  "wholesale-pitfalls",
  "why-i-killed-966-articles",
  "market-structures-perfect-competition-monopoly-and-oligopoly",
  "inventory-management-balancing-stock-and-cash-flow",
];

export const metadata: Metadata = {
  title: "Articles on Data, AI and the Web",
  description:
    "Source-backed articles on data analytics, AI, search and the web. Each piece names its source, shows its method and states what it cannot prove.",
  alternates: { canonical: "/articles" },
  openGraph: {
    siteName: site.name,
    title: "Articles on Data, AI and the Web: Novandri",
    description:
      "Source-backed articles on data analytics, AI, search and the web, with the method and limits stated.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles on Data, AI and the Web: Novandri",
    description:
      "Source-backed articles on data analytics, AI, search and the web, with the method and limits stated.",
  },
};

/** Blog + ItemList JSON-LD so crawlers see the full post inventory */
function blogJsonLd(sortedArticles: Awaited<ReturnType<typeof getSortedArticles>>) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${site.url}/articles#blog`,
        name: `${site.author.name} - Articles`,
        description:
          "Source-backed articles on data analytics, AI, search and the web, with the method and limits stated.",
        url: `${site.url}/articles`,
        inLanguage: "en",
        publisher: {
          "@type": "Person",
          "@id": `${site.url}/#person`,
          name: site.author.name,
          url: site.url,
        },
        blogPost: sortedArticles.map((a) => ({
          "@type": "BlogPosting",
          headline: a.title,
          description: a.description,
          url: `${site.url}/articles/${a.slug}`,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          author: {
            "@type": "Person",
            "@id": `${site.url}/#person`,
            name: site.author.penName,
            url: site.url,
          },
          keywords: a.tags.join(", "),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Articles",
            item: `${site.url}/articles`,
          },
        ],
      },
    ],
  };
}

function shortDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

async function ArticlesContent() {
  'use cache';
  cacheLife('hours');

  const sortedArticles = await getSortedArticles();
  const bySlug = new Map(sortedArticles.map((a) => [a.slug, a]));
  const startHere = startHereSlugs.map((slug) => bySlug.get(slug)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  const latest = sortedArticles.slice(0, 4);
  const tagCounts = [...sortedArticles
    .flatMap((article) => article.tags)
    .reduce((acc, tag) => acc.set(tag, (acc.get(tag) ?? 0) + 1), new Map<string, number>())
    .entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogJsonLd(sortedArticles)).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
        <Reveal>
          <p className="page-eyebrow">01 / Library</p>
          <h1 className="page-title mt-5">Articles</h1>
          <p className="page-subtitle mt-4 max-w-2xl">
            {sortedArticles.length} pieces on data analytics, AI, search and the web.
            Each one names its sources, shows its method and says what it cannot prove.
          </p>
        </Reveal>

        <section className="page-band mt-10 -mx-6 px-6 py-9 sm:-mx-6" aria-label="Article categories">
          <CategoryScroller>
            {tagCounts.map(([category, count]) => (
              <Link
                key={category}
                href={`/articles/category/${categorySlug(category)}`}
                className="page-topic shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {category} <span className="tabular-nums opacity-60">{count}</span>
              </Link>
            ))}
          </CategoryScroller>
        </section>

        <section className="mt-14" aria-labelledby="start-here">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="page-eyebrow">Start here</p>
              <h2 id="start-here" className="page-title mt-2 text-[26px]">Six pieces that show the method</h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
                Different topics, the same rule: a source, a calculation and a limit.
              </p>
            </div>
            <Link href="/feed.xml" className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent hover:underline">
              Subscribe by RSS
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {startHere.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <p className="page-eyebrow">{article.tags[0]}</p>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
                  {article.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{article.description}</p>
                <span className="mt-auto pt-4 text-[11.5px] font-medium text-accent">{article.readingTime}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="latest">
          <p className="page-eyebrow">Latest</p>
          <h2 id="latest" className="page-title mt-2 text-[26px]">Recently published</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {latest.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-5 py-4 transition-colors hover:border-accent/40 hover:bg-tint"
              >
                <div>
                  <p className="text-[14.5px] font-semibold leading-snug text-foreground group-hover:text-accent">{article.title}</p>
                  <p className="mt-1 text-[12px] text-muted">{article.tags.slice(0, 2).join(" · ")}</p>
                </div>
                <time dateTime={article.date} className="shrink-0 text-[11.5px] tabular-nums text-muted">{shortDate(article.date)}</time>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-surface/60 p-6" aria-labelledby="standard">
          <p className="page-eyebrow">Editorial standard</p>
          <h2 id="standard" className="page-title mt-2 text-[22px]">What every piece here has to do</h2>
          <div className="mt-4 grid gap-4 text-[13.5px] leading-relaxed text-muted sm:grid-cols-3">
            <p><strong className="text-foreground">Name the source.</strong> A figure without a link to where it came from is not used.</p>
            <p><strong className="text-foreground">Show the method.</strong> If a number was calculated here, the formula is on the page.</p>
            <p><strong className="text-foreground">State the limit.</strong> Each piece says what its evidence cannot establish.</p>
          </div>
          <p className="mt-4 text-[13px] text-muted">
            Synthetic or simulated data is labelled on the page. Corrections are dated.{" "}
            <Link href="/about" className="font-medium text-accent hover:underline">More about the standard</Link>.
          </p>
        </section>

        <div className="mt-14">
          <ArticleSearch articles={sortedArticles} />
        </div>
      </div>
    </ViewTransition>
  );
}

export default function ArticlesPage() {
  return <ArticlesContent />;
}
