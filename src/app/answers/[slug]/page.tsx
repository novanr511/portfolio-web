import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PortfolioCasePage } from "@/components/portfolio-case-page";
import { answers } from "@/lib/answers";
import { site } from "@/lib/site";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return answers.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = answers.find((a) => a.slug === slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
    keywords: [...entry.tags],
    alternates: { canonical: `/answers/${entry.slug}` },
    openGraph: {
      siteName: site.name,
      type: "article",
      url: `${site.url}/answers/${entry.slug}`,
      title: entry.title,
      description: entry.description,
      publishedTime: entry.date,
      authors: [site.author.penName],
      images: [`${site.url}/opengraph-image`],
    },
    twitter: { card: "summary_large_image", title: entry.title, description: entry.description },
  };
}

export default async function AnswerPage({ params }: Props) {
  const { slug } = await params;
  const entry = answers.find((a) => a.slug === slug);
  if (!entry) notFound();
  const { default: Content } = await import(`@/content/answers/${slug}.mdx`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: entry.title,
        description: entry.description,
        datePublished: entry.date,
        inLanguage: "en",
        author: { "@type": "Person", name: site.author.penName, url: site.url },
        mainEntityOfPage: `${site.url}/answers/${entry.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Answers", item: `${site.url}/answers` },
          { "@type": "ListItem", position: 3, name: entry.title, item: `${site.url}/answers/${entry.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PortfolioCasePage
        eyebrow="Buyer question"
        title={entry.title}
        summary={entry.description}
        sourceLabel="Evidence on this site"
        sourceUrl={site.url}
      >
        <Content />
      </PortfolioCasePage>
    </>
  );
}
