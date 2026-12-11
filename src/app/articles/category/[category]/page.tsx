import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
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

// Note: dynamicParams is incompatible with cacheComponents, and
// notFound() in this route still serves a soft-200 shell, so unknown slugs
// redirect permanently to the articles hub instead of rendering empty.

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
    .slice(0, 3)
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
  if (!category) permanentRedirect("/articles");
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
  if (!category) permanentRedirect("/articles");

  const articles = (await getSortedArticles()).filter((article) =>
    article.tags.includes(category)
  );
  if (articles.length === 0) notFound();

  const topics = relatedTopics(category, articles);

  return (
    <main className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
      <Reveal>
        <Link href="/articles" className="text-sm font-medium text-accent hover:underline">
          ← All articles
        </Link>
        <p className="mt-8 text-sm font-medium uppercase tracking-[0.14em] text-accent">Category</p>
        <h1 className="mt-2 text-[36px] font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-[44px]">
          {category}
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
          {categoryIntro(category, articles)}
        </p>
        {topics.length > 0 && (
          <p className="mt-3 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <Link
                key={topic}
                href={`/articles/category/${categorySlug(topic)}`}
                className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-medium text-accent hover:underline"
              >
                {topic}
              </Link>
            ))}
          </p>
        )}
        <p className="mt-3 text-sm text-muted">
          Written by <Link href="/about" className="font-medium text-accent underline-offset-4 hover:underline">me</Link>.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <Reveal key={article.slug} delay={index * 80}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
