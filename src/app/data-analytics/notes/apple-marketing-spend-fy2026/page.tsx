import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { AutoTableOfContents } from "@/components/auto-table-of-contents";
import Content from "@/content/data-analytics/notes/apple-marketing-spend-fy2026.mdx";
import { site } from "@/lib/site";

/** Full prerender at build; the note FAQ reads a local MDX file. */
export const instant = false;

export const metadata: Metadata = {
  title: { absolute: "Apple Marketing Spend as Share of Revenue, FY2023–FY2026 | Novandri" },
  description:
    "Apple's selling and marketing expense was 4.414 percent of revenue in FY2026, down from 4.764 percent in FY2023, using SEC XBRL facts.",
  alternates: {
    canonical: "/data-analytics/notes/apple-marketing-spend-fy2026",
  },
  openGraph: {
    siteName: site.name,
    type: "article",
    url: `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026`,
    title: "Apple Marketing Spend as Share of Revenue, FY2023–FY2026 | Novandri",
    description:
      "Apple's selling and marketing expense was 4.414 percent of revenue in FY2026, down from 4.764 percent in FY2023, using SEC XBRL facts.",
    publishedTime: "2026-11-29",
    modifiedTime: "2026-11-29",
    authors: [site.author.penName],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apple Marketing Spend as Share of Revenue, FY2023–FY2026 | Novandri",
    description:
      "Apple's selling and marketing expense was 4.414 percent of revenue in FY2026, down from 4.764 percent in FY2023, using SEC XBRL facts.",
  },
};

  type FaqEntry = { question: string; answer: string };

async function getNoteFaq(): Promise<FaqEntry[]> {
  const raw = await readFile(
    path.join(process.cwd(), "src/content/data-analytics/notes/apple-marketing-spend-fy2026.mdx"),
    "utf8"
  );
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

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026#article`,
        headline: "Apple Marketing Spend as Share of Revenue, FY2023 to FY2026",
        description: "Apple's selling and marketing expense was 4.414 percent of revenue in FY2026, down from 4.764 percent in FY2023, using SEC XBRL facts.",
        datePublished: "2026-11-29",
        dateModified: "2026-11-29",
        inLanguage: "en",
        keywords: "Data note, Marketing, SEC XBRL, Public company",
        about: {
          "@type": "Organization",
          name: "Apple Inc.",
          sameAs: "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/0000320193-26-000026-index.html",
        },
        citation: [
          "https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/SellingAndMarketingExpense.json",
          "https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/RevenueFromContractWithCustomerExcludingAssessedTax.json",
        ],
        temporalCoverage: "2022-09-25/2026-09-26",
        variableMeasured: [
          { "@type": "PropertyValue", name: "Selling and marketing expense", unitText: "USD billion" },
          { "@type": "PropertyValue", name: "Revenue", unitText: "USD billion" },
          { "@type": "PropertyValue", name: "Share of revenue", unitText: "percent" },
        ],
        author: {
          "@type": "Person",
          "@id": `${site.url}/#person`,
          name: site.author.penName,
          url: site.url,
        },
        publisher: { "@type": "Person", name: site.author.penName },
        mainEntityOfPage: `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026`,
        image: `${site.url}/images/data-notes/apple-marketing-spend-fy2026-1.png`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Data analytics", item: `${site.url}/data-analytics` },
          { "@type": "ListItem", position: 3, name: "Data story archive", item: `${site.url}/data-analytics/data-story` },
          { "@type": "ListItem", position: 4, name: "Apple marketing spend", item: `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026` },
        ],
      },
    ],
  };

export default async function Page() {
  const faq = await getNoteFaq();

  return (
    <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-14 sm:pt-20">
      <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_220px] xl:gap-8">
        <aside className="hidden xl:block">
          <AutoTableOfContents />
        </aside>

        <article className="mx-auto max-w-3xl">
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
        <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">
          Apple Marketing Spend as Share of Revenue, FY2023 to FY2026
        </h1>
        <p className="page-subtitle mt-4 text-[16px]">
          Apple's selling and marketing expense was 4.414 percent of revenue in FY2026, down from 4.764 percent in FY2023, using SEC XBRL facts.
        </p>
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
          Published <time dateTime="2026-11-29">November 29, 2026</time> · Source: <a href="https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/SellingAndMarketingExpense.json" rel="nofollow">SEC XBRL company facts</a>. Retrieved 2026-11-30.
        </p>
      </header>
      <div className="prose prose-lg prose-article mt-10 max-w-none">
        <Content />
        </div>
      </article>

      <div aria-hidden className="hidden xl:block" />
    </div>
  </div>
  );
}
