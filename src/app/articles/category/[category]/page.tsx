import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArticleCard } from "@/components/article-card";
import { Reveal } from "@/components/reveal";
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

  const articles = (await getSortedArticles()).filter((article) =>
    article.tags.includes(category)
  );
  if (articles.length === 0) notFound();

  const topics = relatedTopics(category, articles);

  const [featured, secondStory, thirdStory, ...restArticles] = articles;

  return (
    <main>
      <section className="bg-neutral-950 text-neutral-50" aria-labelledby="topic-heading">
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
              <li><Link href="/" className="text-sky-300 hover:underline">Home</Link></li>
              <li aria-hidden className="text-neutral-500">›</li>
              <li><Link href="/topics" className="text-sky-300 hover:underline">Topics</Link></li>
              <li aria-hidden className="text-neutral-500">›</li>
              <li aria-current="page" className="text-neutral-200">{category}</li>
            </ol>
          </nav>

          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">Article topic</p>
          <h1 id="topic-heading" className="mt-3 text-[42px] font-bold leading-none tracking-tight sm:text-[56px]">{category}</h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-neutral-300">
            {categoryIntro(category, articles)}
          </p>
          <p className="mt-3 text-[13px] text-neutral-400">
            {articles.length} articles · Written by{" "}
            <Link href="/about" className="font-medium text-sky-300 hover:underline">Rachmadwipa Novandri</Link>
          </p>

          {topics.length > 0 && (
            <nav className="mt-8 flex flex-wrap gap-2" aria-label={"Related topics to " + category}>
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
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <section className="mt-12 grid gap-10 lg:grid-cols-3" aria-label={"Featured in " + category}>
          <Link
            href={"/articles/" + featured.slug}
            className="group block border-t-2 border-foreground pt-5 focus-visible:outline-2 focus-visible:outline-accent lg:col-span-2"
          >
            {featured.image && (
              <Image src={featured.image} alt={featured.imageAlt ?? ""} width={1200} height={675} sizes="(max-width: 1024px) 100vw, 760px" className="aspect-[16/9] w-full object-cover" fetchPriority="high" />
            )}
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Article | {new Date(featured.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
            <h2 className="mt-3 font-serif text-[32px] leading-tight group-hover:text-accent sm:text-[40px]">{featured.title}</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{featured.description}</p>
            <p className="mt-3 text-[12.5px] text-muted">{featured.readingTime}</p>
          </Link>

          <div className="flex flex-col gap-8 border-t-2 border-border pt-5 lg:border-t-0 lg:pt-0">
            {[secondStory, thirdStory].filter(Boolean).map((article) => (
              <Link
                key={article.slug}
                href={"/articles/" + article.slug}
                className="group flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-accent"
              >
                {article.image && (
                  <Image src={article.image} alt={article.imageAlt ?? ""} width={320} height={180} sizes="160px" className="aspect-[16/9] w-32 shrink-0 object-cover" loading="lazy" />
                )}
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Article | {new Date(article.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span className="mt-1.5 block font-serif text-[19px] leading-snug group-hover:text-accent">{article.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-border bg-surface/60 p-6" aria-label={"Follow new " + category + " articles"}>
          <h2 className="font-serif text-[22px]">Follow new {category} writing</h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
            New articles are added to the RSS feed when published. The topics index collects every
            article category in one place.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/feed.xml" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90">RSS feed</a>
            <Link href="/topics" className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-5 py-2.5 text-[14px] font-medium transition-colors hover:border-accent/40">All topics A to Z</Link>
            <Link href="/articles" className="inline-flex min-h-11 items-center px-2 text-[14px] font-medium text-accent hover:underline">All articles</Link>
          </div>
        </section>

        {restArticles.length > 0 && (
          <section className="mt-14" aria-label={"More " + category + " articles"}>
            <h2 className="font-serif text-[28px]">More in {category}</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {restArticles.map((article, index) => (
                <Reveal key={article.slug} delay={(index % 9) * 60}>
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
