import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ViewTransition } from "react";
import { site } from "@/lib/site";

export const instant = false;

type Entry = {
  slug: string;
  title: string;
  description: string;
  company: string;
  date: string;
  retrieved_at: string;
  graphic: string;
  source_label: string;
};

async function getEntries(): Promise<Entry[]> {
  const files = [
    "docs/data-note-batch-2026-11-30.json",
    "docs/data-note-batch-2026-11-30-02.json",
    "docs/data-note-batch-2026-11-30-03.json",
    "docs/data-note-batch-2026-11-30-04.json",
    "docs/data-note-batch-2026-11-30-10.json",
    "docs/data-note-batch-round2-11.json",
    "docs/data-note-batch-round2-12.json",
    "docs/data-note-batch-round2-13.json",
    "docs/data-note-batch-round2-14.json",
    "docs/data-note-batch-round2-15.json",
    "docs/data-note-batch-round2-16.json",
    "docs/data-note-batch-round2-17.json",
    "docs/data-note-batch-round2-18.json",
    "docs/data-note-batch-round2-19.json",
    "docs/data-note-batch-round2-20.json",
    "docs/data-note-batch-round3-30.json",
    "docs/data-note-batch-round3-29.json",
    "docs/data-note-batch-round3-28.json",
    "docs/data-note-batch-round3-27.json",
    "docs/data-note-batch-round3-26.json",
    "docs/data-note-batch-round3-25.json",
    "docs/data-note-batch-round3-24.json",
    "docs/data-note-batch-round3-23.json",
    "docs/data-note-batch-round3-22.json",
    "docs/data-note-batch-round3-21.json",
    "docs/data-note-batch-2026-11-30-09.json",
    "docs/data-note-batch-2026-11-30-08.json",
    "docs/data-note-batch-2026-11-30-07.json",
    "docs/data-note-batch-2026-11-30-06.json",
    "docs/data-note-batch-2026-11-30-05.json",
    "docs/data-note-batch-round4-31.json",
    "docs/data-note-batch-round4-32.json",
    "docs/data-note-batch-round4-33.json",
    "docs/data-note-batch-round4-34.json",
    "docs/data-note-batch-round4-35.json",
    "docs/data-note-batch-round4-36.json",
    "docs/data-note-batch-round4-37.json",
    "docs/data-note-batch-round4-38.json",
    "docs/data-note-batch-round4-39.json",
    "docs/data-note-batch-round4-40.json",
  ];
  const all: Entry[] = [];
  for (const file of files) {
    const raw = await readFile(path.join(process.cwd(), file), "utf8");
    all.push(...JSON.parse(raw).articles);
  }
  return all;
}

export async function generateStaticParams() {
  const entries = await getEntries();
  return entries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = (await getEntries()).find((item) => item.slug === slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: `/data-analytics/notes/${entry.slug}` },
    openGraph: {
      siteName: site.name,
      type: "article",
      url: `${site.url}/data-analytics/notes/${entry.slug}`,
      title: entry.title,
      description: entry.description,
      publishedTime: entry.date,
      modifiedTime: entry.date,
      authors: [site.author.penName],
      images: [entry.graphic],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [entry.graphic],
    },
  };
}

export default async function DataNotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = (await getEntries()).find((item) => item.slug === slug);
  if (!entry) notFound();

  let Content;
  try {
    ({ default: Content } = await import(`@/content/data-analytics/notes/${slug}.mdx`));
  } catch {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/data-analytics/notes/${entry.slug}#article`,
    headline: entry.title,
    description: entry.description,
    datePublished: entry.date,
    dateModified: entry.date,
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.author.penName,
      url: site.url,
    },
    publisher: { "@type": "Person", name: site.author.penName },
    mainEntityOfPage: `${site.url}/data-analytics/notes/${entry.slug}`,
    image: `${site.url}${entry.graphic}`,
  };

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
        <Link
          href="/data-analytics"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>←</span> All data analytics work
        </Link>
        <header className="mt-9">
          <p className="page-eyebrow">Data note</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">{entry.title}</h1>
          <p className="page-subtitle mt-4 text-[16px]">{entry.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <Image
              src="/novandri-portrait.jpg"
              alt={`Portrait of ${site.author.name}`}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-border object-cover"
            />
            <div>
              <p className="text-[13.5px] font-medium text-foreground">{site.author.name}</p>
              <p className="text-[12.5px] text-muted">{site.author.jobTitle}</p>
            </div>
          </div>
          <p className="mt-5 text-[13.5px] text-muted">
            Source: {entry.source_label}. Retrieved {entry.retrieved_at}.
          </p>
        </header>
        <div className="prose prose-lg prose-article mt-10 max-w-none">
          <Content />
        </div>
      </div>
    </ViewTransition>
  );
}
