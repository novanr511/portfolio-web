import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { AutoTableOfContents } from "@/components/auto-table-of-contents";
import {
  getAdjacentArticles,
  getArticle,
  getArticleFaq,
  getSortedArticles,
  categorySlug,
} from "@/lib/articles";
import { site } from "@/lib/site";

/** Full prerender at build; skip instant-UI validation (static content) */
export const instant = false;


export function generateStaticParams() {
  return getSortedArticles().then((all) => all.map((a) => ({ slug: a.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    keywords: [...article.tags],
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      siteName: site.name,
      type: "article",
      url: `${site.url}/articles/${article.slug}`,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: [site.author.penName],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const { default: Post } = await import(`@/content/articles/${slug}.mdx`);
  const { newer, older } = getAdjacentArticles(await getSortedArticles(), slug);
  const faq = await getArticleFaq(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${site.url}/articles/${article.slug}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.updated ?? article.date,
        inLanguage: "en",
        author: {
          "@type": "Person",
          "@id": `${site.url}/#person`,
          name: site.author.penName,
          url: site.url,
        },
        publisher: {
          "@type": "Person",
          name: site.author.penName,
        },
        mainEntityOfPage: `${site.url}/articles/${article.slug}`,
        keywords: article.tags.join(", "),
        ...(article.image
          ? {
              image: {
                "@type": "ImageObject",
                url: `${site.url}${article.image}`,
                ...(article.imageAlt ? { caption: article.imageAlt } : {}),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Articles",
            item: `${site.url}/articles`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${site.url}/articles/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {faq.length >= 2 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map((entry) => ({
                "@type": "Question",
                name: entry.question,
                acceptedAnswer: { "@type": "Answer", text: entry.answer },
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div className="mx-auto max-w-[1400px] px-6 pb-16 pt-14 sm:pt-20">
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_220px] xl:gap-8">
          <aside className="hidden xl:block">
            <AutoTableOfContents />
          </aside>

          <article className="mx-auto max-w-2xl">
            <div className="mb-6 xl:hidden">
              <AutoTableOfContents variant="mobile" />
            </div>

            {/* Back link */}
        <Reveal>
          <Link
            href="/articles"
            transitionTypes={["nav-back"]}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted transition-colors hover:text-accent"
          >
            <span aria-hidden>←</span> All articles
          </Link>
        </Reveal>

        {/* Article header */}
        <Reveal delay={60}>
          <header className="mt-8">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/articles/category/${categorySlug(tag)}`}
                  className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-medium text-accent"
                >
                  {tag}
                </Link>
              ))}
            </div>
            <h1 className="mt-5 text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[44px]">
              {article.title}
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              {article.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-5 text-[13px] text-muted">
              <Link href="/about" className="whitespace-nowrap font-medium text-foreground underline-offset-4 hover:text-accent hover:underline">
                {site.author.penName}
              </Link>
              <time dateTime={article.date} className="whitespace-nowrap">
                {new Date(article.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="text-border" aria-hidden>
                ·
              </span>
              <span>{article.readingTime}</span>
              {article.updated && (
                <>
                  <span className="text-border" aria-hidden>
                    ·
                  </span>
                  <time dateTime={article.updated}>
                    Last reviewed{" "}
                    {new Date(article.updated).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </>
              )}
            </div>
          </header>
        </Reveal>

        {/* Supporting figure (visual explainer) */}
        {article.image && (
          <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={article.image}
              alt={article.imageAlt ?? article.title}
              width={1600}
              height={900}
              sizes="(max-width: 672px) 100vw, 672px"
              className="h-auto w-full object-cover"
              priority
            />
            {article.imageCaption && (
              <figcaption className="border-t border-border px-4 py-3 text-[12.5px] leading-relaxed text-muted">
                {article.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Body — rendered directly: long content must never be gated behind
            an IntersectionObserver threshold it can never reach. */}
        <div className="prose prose-lg prose-article mt-12 max-w-none prose-p:leading-[1.8] prose-headings:tracking-[-0.01em]">
          <Post />
        </div>

        {/* Prev / next — stacked, Medium-style */}
        <Reveal>
          <nav
            className="mt-16 flex flex-col gap-4 border-t border-border pt-10"
            aria-label="More articles"
          >
            {older ? (
              <Link
                href={`/articles/${older.slug}`}
                transitionTypes={["nav-forward"]}
                className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-tint"
              >
                <span className="text-[12px] font-medium uppercase tracking-wide text-muted">
                  Older
                </span>
                <p className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground group-hover:text-accent">
                  {older.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link
                href={`/articles/${newer.slug}`}
                transitionTypes={["nav-forward"]}
                className="group rounded-2xl border border-border bg-surface p-5 text-right transition-colors hover:border-accent/30 hover:bg-tint"
              >
                <span className="text-[12px] font-medium uppercase tracking-wide text-muted">
                  Newer
                </span>
                <p className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground group-hover:text-accent">
                  {newer.title}
                </p>
              </Link>
            ) : (
              <span />
            )}
          </nav>
          </Reveal>
          </article>

          <div aria-hidden className="hidden xl:block" />
        </div>
      </div>
    </ViewTransition>
  );
}
