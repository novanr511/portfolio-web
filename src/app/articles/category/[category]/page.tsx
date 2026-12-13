import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { categorySlug, getArticleCategories, getSortedArticles } from "@/lib/articles";
import { categoryIntros, categoryTitle, fallbackCategoryIntro } from "@/lib/article-category-intros";

type Article = Awaited<ReturnType<typeof getSortedArticles>>[number];
type Props = { params: Promise<{ category: string }> };

/**
 * This route awaits `params` and reads the article collection at request
 * time. Under Cache Components that is uncached/runtime data, which blocks
 * prerendering of the static shell. The sibling dynamic routes
 * (`/articles/[slug]`, `/keystatic/[[...params]]`) opt out the same way.
 */
export const instant = false;

// Unknown slugs (typos, retired categories) fall through to the not-found
// page. Only slugs generated from real article tags are valid categories.

const DESCRIPTION_LIMIT = 158;

/** Topics that co-occur most often with a category, excluding the category itself. */
function relatedTopics(category: string, articles: Article[]): string[] {
  const counts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) {
      if (tag !== category) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([tag]) => tag);
}

function truncate(text: string): string {
  if (text.length <= DESCRIPTION_LIMIT) return text;
  const cut = text.slice(0, DESCRIPTION_LIMIT - 1);
  return cut.replace(/[,;:\s]+\S*$/, "") + ".";
}

/** What the category covers, from the curated map or its own neighbours. */
function categoryIntro(category: string, articles: Article[]): string {
  return categoryIntros[category] ?? fallbackCategoryIntro(category, relatedTopics(category, articles));
}

export async function generateStaticParams() {
  const categories = await getArticleCategories();
  return categories.map((category) => ({ category: categorySlug(category) }));
}

async function getCategory(slug: string) {
  const categories = await getArticleCategories();
  return categories.find((category) => categorySlug(category) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();
  const articles = (await getSortedArticles()).filter((article) => article.tags.includes(category));
  const description = truncate(categoryIntro(category, articles));
  const title = categoryTitle(category);
  return {
    title: { absolute: `${title} | Novandri` },
    description,
    alternates: { canonical: `/articles/category/${slug}` },
    openGraph: {
      title,
      description,
      url: `/articles/category/${slug}`,
    },
  };
}

export default async function ArticleCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const allArticles = await getSortedArticles();
  const articles = allArticles.filter((article) => article.tags.includes(category));
  if (articles.length === 0) notFound();

  const topics = relatedTopics(category, articles);

  const featured = articles[0];
  const sideArticles = articles.slice(1, 3);
  const listRows = articles.slice(3, 13);
  const archiveRest = articles.slice(13);

  const relatedCounts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) {
      if (tag !== category) relatedCounts.set(tag, (relatedCounts.get(tag) ?? 0) + 1);
    }
  }
  const relatedTop = [...relatedCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag, count]) => ({ tag, count }));

  const tagCounts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const categoryCounts = new Map<string, number>();
  for (const article of allArticles) {
    for (const tag of article.tags) categoryCounts.set(tag, (categoryCounts.get(tag) ?? 0) + 1);
  }
  const otherTopics = [...categoryCounts.entries()]
    .filter(([name]) => name !== category)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, count]) => ({ name, count }));

  const years = articles.map((a) => new Date(a.date).getFullYear());
  const yearSpan = years.length ? Math.min(...years) + " to " + Math.max(...years) : "";

  const eyebrowFor = (article: (typeof articles)[number]) =>
    "Article | " +
    new Date(article.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <main className="bg-neutral-950 text-neutral-100">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-10" aria-labelledby="topic-heading">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
            <li><Link href="/" className="text-sky-300 hover:underline">Home</Link></li>
            <li aria-hidden className="text-neutral-500">›</li>
            <li><Link href="/topics" className="text-sky-300 hover:underline">Topics</Link></li>
            <li aria-hidden className="text-neutral-500">›</li>
            <li aria-current="page" className="text-neutral-200">{category}</li>
          </ol>
        </nav>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">Article topic</p>
            <h1 id="topic-heading" className="mt-3 text-[44px] font-bold leading-none tracking-tight text-white sm:text-[60px]">{category}</h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-neutral-300">
              {categoryIntro(category, articles)}
            </p>
            <p className="mt-3 text-[13.5px] text-neutral-400">
              Showing all {articles.length} articles in this topic. Written by{" "}
              <Link href="/about" className="font-medium text-sky-300 hover:underline">Rachmadwipa Novandri</Link>.
            </p>
          </div>
          <form action="/search" method="get" role="search" className="lg:justify-self-end">
            <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400" htmlFor="article-topic-search">Search within this topic</label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="article-topic-search"
                name="q"
                type="search"
                placeholder={"Search " + category.toLowerCase() + " articles..."}
                className="h-11 min-w-0 flex-1 rounded-md border border-white/25 bg-white px-4 text-[14px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-sky-300 lg:w-64 lg:flex-none"
              />
              <button type="submit" className="inline-flex h-11 items-center rounded-md bg-sky-300 px-4 text-[14px] font-semibold text-neutral-950 transition-opacity hover:opacity-90">
                Search
              </button>
            </div>
            <p className="mt-2 text-[12px] text-neutral-500">Try a method, a tool, or a tag name.</p>
          </form>
        </div>

        {topics.length > 0 && (
          <nav className="mt-9 flex flex-wrap gap-2 border-y border-white/15 py-5" aria-label={"Related topics to " + category}>
            {topics.map((topic) => (
              <Link
                key={topic}
                href={"/articles/category/" + categorySlug(topic)}
                className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-4 py-2 text-[13px] font-medium text-neutral-100 transition-colors hover:border-sky-300 hover:text-sky-200"
              >
                {topic}
              </Link>
            ))}
          </nav>
        )}

        <dl className="mt-6 grid grid-cols-3 gap-6">
          {[
            { value: String(articles.length), label: "Articles in this topic" },
            { value: String(tagCounts.size), label: "Tags indexed" },
            { value: yearSpan, label: "Years covered" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-400">{stat.label}</dt>
              <dd className="mt-1 font-serif text-[30px] leading-none text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        {featured && (
          <section className="grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-3" aria-label={"Featured in " + category}>
            <Link href={"/articles/" + featured.slug} className="group block focus-visible:outline-2 focus-visible:outline-sky-300 lg:col-span-2">
              {featured.image && (
                <Image src={featured.image} alt={featured.imageAlt ?? ""} width={1200} height={675} sizes="(max-width: 1024px) 100vw, 760px" className="aspect-[16/9] w-full object-cover" fetchPriority="high" />
              )}
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">{eyebrowFor(featured)}</p>
              <h2 className="mt-3 font-serif text-[34px] leading-tight text-white group-hover:text-sky-200 sm:text-[44px]">{featured.title}</h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-neutral-300">{featured.description}</p>
              <p className="mt-3 text-[12.5px] text-neutral-400">{featured.readingTime}</p>
            </Link>

            <div className="flex flex-col">
              {sideArticles.map((article) => (
                <Link key={article.slug} href={"/articles/" + article.slug} className="group block border-t border-white/15 py-6 first:border-t-0 first:pt-0 focus-visible:outline-2 focus-visible:outline-sky-300">
                  {article.image && (
                    <Image src={article.image} alt={article.imageAlt ?? ""} width={640} height={360} sizes="(max-width: 1024px) 100vw, 360px" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                  )}
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">{eyebrowFor(article)}</p>
                  <h3 className="mt-2 font-serif text-[24px] leading-snug text-white group-hover:text-sky-200">{article.title}</h3>
                  <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-neutral-400">{article.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 grid gap-6 border border-white/15 bg-white/[0.04] p-6 sm:p-7 lg:grid-cols-[1.3fr_1fr] lg:items-center" aria-label={"Follow new " + category + " articles"}>
          <div>
            <h2 className="font-serif text-[24px] text-white">Follow new {category} writing</h2>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-neutral-400">
              New articles are added to the RSS feed when published. The topics index collects every
              article category in one place.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <a href="/feed.xml" className="inline-flex min-h-11 items-center rounded-md bg-sky-300 px-5 py-2.5 text-[14px] font-semibold text-neutral-950 transition-opacity hover:opacity-90">RSS feed</a>
            <Link href="/topics" className="inline-flex min-h-11 items-center px-1 text-[14px] font-medium text-sky-300 hover:underline">All topics A to Z</Link>
          </div>
        </section>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
          <section aria-label={"All " + category + " articles"}>
            <h2 className="text-[26px] font-bold tracking-tight text-white">All {category} articles</h2>
            <p className="mt-2 text-[13.5px] text-neutral-400">
              Showing all {articles.length} articles, newest first.
            </p>

            <div className="mt-4">
              {listRows.map((article, i) => (
                <Link key={article.slug} href={"/articles/" + article.slug} className="group flex items-start gap-5 border-t border-white/15 py-6 focus-visible:outline-2 focus-visible:outline-sky-300">
                  {article.image && (
                    <span className="hidden shrink-0 sm:block">
                      <Image src={article.image} alt={article.imageAlt ?? ""} width={320} height={180} sizes="160px" className="aspect-[16/9] w-40 object-cover" loading="lazy" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">{eyebrowFor(article)}</span>
                    <span className="mt-2 block font-serif text-[25px] leading-snug text-white group-hover:text-sky-200">{article.title}</span>
                    <span className="mt-2 line-clamp-2 block max-w-3xl text-[14.5px] leading-relaxed text-neutral-400">{article.description}</span>
                    <span className="mt-3 block text-[12px] text-neutral-500">{article.readingTime}</span>
                  </span>
                  <span aria-hidden className="sr-only">Row {i + 4}</span>
                </Link>
              ))}
            </div>

            {archiveRest.length > 0 && (
              <>
                <h3 className="mt-12 font-serif text-[22px] text-white">The full {category} archive</h3>
                <p className="mt-2 text-[13px] text-neutral-400">Every remaining article in this topic, newest first.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {archiveRest.map((article) => (
                    <Link key={article.slug} href={"/articles/" + article.slug} className="group block h-full border border-white/15 bg-white/[0.03] transition-colors hover:border-sky-300/50 focus-visible:outline-2 focus-visible:outline-sky-300">
                      {article.image && (
                        <Image src={article.image} alt={article.imageAlt ?? ""} width={800} height={450} sizes="(max-width: 640px) 100vw, 400px" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                      )}
                      <span className="block p-5">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">{eyebrowFor(article)}</span>
                        <span className="mt-2 block font-serif text-[19px] leading-snug text-white group-hover:text-sky-200">{article.title}</span>
                        <span className="mt-2 line-clamp-3 block text-[13px] leading-relaxed text-neutral-400">{article.description}</span>
                        <span className="mt-3 block text-[12px] text-neutral-500">{article.readingTime}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </section>

          <aside aria-label={"Refine " + category} className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-white/15 bg-white/[0.03] p-5">
              <h2 className="bg-white/[0.06] px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">Refine your selection</h2>

              {relatedTop.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-neutral-300">Related topics</h3>
                  <ul className="mt-3 space-y-1">
                    {relatedTop.map(({ tag, count }) => (
                      <li key={tag}>
                        <Link href={"/articles/category/" + categorySlug(tag)} className="flex min-h-11 items-center justify-between gap-3 py-1 text-[14px] text-neutral-200 hover:text-sky-200 hover:underline">
                          <span>{tag}</span>
                          <span className="text-[12px] text-neutral-500">({count})</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {topTags.length > 0 && (
                <div className="mt-6 border-t border-white/15 pt-5">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-neutral-300">Tags in this topic</h3>
                  <ul className="mt-3 space-y-1">
                    {topTags.map(([tag, count]) => (
                      <li key={tag}>
                        <Link href={"/search?q=" + encodeURIComponent(tag)} className="flex min-h-11 items-center justify-between gap-3 py-1 text-[14px] text-neutral-200 hover:text-sky-200 hover:underline">
                          <span>{tag}</span>
                          <span className="text-[12px] text-neutral-500">({count})</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 border-t border-white/15 pt-5">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-neutral-300">Browse topics</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-neutral-400">
                  Every article category with live counts lives in the{" "}
                  <Link href="/topics" className="font-medium text-sky-300 hover:underline">topics A to Z index</Link>.
                </p>
              </div>
            </div>

            <p className="mt-4 px-1 text-[12.5px] leading-relaxed text-neutral-500">
              Related-topic counts show how often another tag appears on the same articles as {category}.
            </p>
          </aside>
        </div>

        {otherTopics.length > 0 && (
          <section className="mt-16 border-t border-white/15 pt-10" aria-label="Other topics">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-[28px] text-white">Keep exploring</h2>
              <Link href="/topics" className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-sky-300 hover:underline">
                All topics A to Z
              </Link>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherTopics.map(({ name, count }) => (
                <Link key={name} href={"/articles/category/" + categorySlug(name)} className="group block h-full border-t-2 border-white/20 pt-4 focus-visible:outline-2 focus-visible:outline-sky-300">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">Article topic</p>
                  <h3 className="mt-2 font-serif text-[22px] text-white group-hover:text-sky-200">{name}</h3>
                  <p className="mt-2 text-[13px] text-neutral-400">{count} articles</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
