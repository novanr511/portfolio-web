import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { ViewTransition } from "react";
import { AutoTableOfContents } from "@/components/auto-table-of-contents";
import { site } from "@/lib/site";

/** Full prerender at build; FAQ reads the local MDX file. */
export const instant = false;

type Entry = {
  slug: string;
  title: string;
  meta_title?: string;
  description: string;
  company: string;
  date: string;
  retrieved_at: string;
  graphic: string;
  source_label: string;
  domain?: string;
  metric?: string;
  unit?: string;
  region?: string;
  period?: string;
  source_url?: string;
  tags?: string[];
  question?: string;
};

let entriesCache: Promise<Entry[]> | null = null;

async function getEntries(): Promise<Entry[]> {
  entriesCache ??= loadEntries();
  return entriesCache;
}

let datasetIndexCache: Promise<Map<string, string>> | null = null;

async function getDatasetId(slug: string): Promise<string | null> {
  datasetIndexCache ??= (async () => {
    const map = new Map<string, string>();
    try {
      const registryFiles = (await readdir(path.join(process.cwd(), "data", "registry"))).filter((f) => f.endsWith(".json"));
      for (const file of registryFiles) {
        const reg = JSON.parse(await readFile(path.join(process.cwd(), "data", "registry", file), "utf8"));
        if (Array.isArray(reg.stories)) {
          for (const s of reg.stories as string[]) {
            if (!map.has(s)) map.set(s, reg.id);
          }
        }
      }
    } catch {}
    return map;
  })();
  return (await datasetIndexCache).get(slug) ?? null;
}

async function loadEntries(): Promise<Entry[]> {
  const docsDir = path.join(process.cwd(), "docs");
  const files = (await readdir(docsDir))
    .filter((name) => /^data-note-batch-.*\.json$/.test(name))
    .sort()
    .map((name) => path.join(docsDir, name));
  const all: Entry[] = [];
  for (const file of files) {
    const raw = await readFile(file, "utf8");
    all.push(...JSON.parse(raw).articles);
  }
  return all;
}

type FaqEntry = { question: string; answer: string };

async function getNoteFaq(slug: string): Promise<FaqEntry[]> {
  let raw: string;
  try {
    raw = await readFile(
      path.join(process.cwd(), "src/content/data-analytics/notes", `${slug}.mdx`),
      "utf8"
    );
  } catch {
    return [];
  }
  return raw
    .split(/^##\s+/m)
    .slice(1)
    .map((section) => {
      const lineEnd = section.indexOf("\n");
      if (lineEnd === -1) return null;
      const question = section.slice(0, lineEnd).trim();
      if (!question.endsWith("?")) return null;
      const paragraph = section
        .slice(lineEnd + 1)
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .find((part) => part && !part.startsWith("<") && !part.startsWith("|"));
      if (!paragraph) return null;
      const answer = paragraph
        .replace(/<[^>]+>/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`*_>]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      return answer.length >= 20 ? { question, answer } : null;
    })
    .filter((entry): entry is FaqEntry => entry !== null)
    .slice(0, 8);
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
  const metaTitle = entry.meta_title || entry.title;
  return {
    title: { absolute: metaTitle },
    description: entry.description,
    alternates: { canonical: `/data-analytics/notes/${entry.slug}` },
    openGraph: {
      siteName: site.name,
      type: "article",
      url: `${site.url}/data-analytics/notes/${entry.slug}`,
      title: metaTitle,
      description: entry.description,
      publishedTime: entry.date,
      modifiedTime: entry.date,
      authors: [site.author.penName],
      images: [entry.graphic],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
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

  const faq = await getNoteFaq(slug);
  const sourceUrl = entry.source_url || (entry.source_label.startsWith("http") ? entry.source_label : site.url);
  const canonical = `${site.url}/data-analytics/notes/${entry.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: entry.title,
        description: entry.description,
        datePublished: entry.date,
        dateModified: entry.date,
        inLanguage: "en",
        keywords: (entry.tags ?? []).join(", "),
        about: {
          "@type": "Thing",
          name: entry.metric || entry.title,
        },
        citation: [sourceUrl],
        ...(entry.period ? { temporalCoverage: entry.period } : {}),
        ...(entry.unit ? { variableMeasured: { "@type": "PropertyValue", name: entry.metric || entry.title, unitText: entry.unit } } : {}),
        author: {
          "@type": "Person",
          "@id": `${site.url}/#person`,
          name: site.author.penName,
          url: site.url,
        },
        publisher: { "@type": "Person", name: site.author.penName },
        mainEntityOfPage: canonical,
        image: `${site.url}${entry.graphic}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Data analytics", item: `${site.url}/data-analytics` },
          { "@type": "ListItem", position: 3, name: "Data story archive", item: `${site.url}/data-analytics/data-story` },
          { "@type": "ListItem", position: 4, name: entry.title, item: canonical },
        ],
      },
    ],
  };

  const datasetId = await getDatasetId(slug);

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
      <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-14 sm:pt-20">
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_220px] xl:gap-8">
          <aside className="hidden xl:block">
            <AutoTableOfContents />
          </aside>

          <article className="mx-auto max-w-3xl">
        <Link
          href="/data-analytics"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>←</span> All data analytics work
        </Link>

        <div className="mt-6 xl:hidden">
          <AutoTableOfContents variant="mobile" />
        </div>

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
            Published <time dateTime={entry.date}>{new Date(entry.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time> · Source: <a href={sourceUrl} rel="nofollow">{entry.source_label}</a>. Retrieved {entry.retrieved_at}.
          </p>
        </header>
        <div className="prose prose-lg prose-article prose-data-note mt-10 max-w-none">
          <Content />
          </div>

        <section className="mt-12 rounded-2xl border border-border bg-surface/60 p-6" aria-label="Materials for this note">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">Data file and method</h2>
          <ul className="mt-4 space-y-2 text-[14px] leading-relaxed">
            <li>
              <Link href="/methodology" className="font-medium text-accent hover:underline">How this site works with data</Link>
              {" "}(sources, formulas, limits, and corrections)
            </li>
            <li>
              Source: <a href={sourceUrl} rel="nofollow" className="font-medium text-accent hover:underline">{entry.source_label}</a>
              {entry.retrieved_at ? `, retrieved ${entry.retrieved_at}` : ""}
            </li>
            {datasetId && (
              <li>
                <a href={`/data/download/${datasetId}`} className="font-medium text-accent hover:underline">Download the registered dataset (CSV)</a>
              </li>
            )}
          </ul>
        </section>
        </article>

        <div aria-hidden className="hidden xl:block" />
      </div>
    </div>
    </ViewTransition>
  );
}
