import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Content from "@/content/data-analytics/notes/apple-marketing-spend-fy2026.mdx";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Apple Marketing Spend Rose 16% FY2023–FY2026 | Novandri" },
  description:
    "Selling and marketing expense as a share of revenue, using Apple SEC XBRL facts for four fiscal years.",
  alternates: {
    canonical: "/data-analytics/notes/apple-marketing-spend-fy2026",
  },
  openGraph: {
    siteName: site.name,
    type: "article",
    url: `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026`,
    title: "Apple Marketing Spend Rose 16% FY2023–FY2026 | Novandri",
    description:
      "Selling and marketing expense as a share of revenue, using Apple SEC XBRL facts for four fiscal years.",
    publishedTime: "2026-11-29",
    modifiedTime: "2026-11-29",
    authors: [site.author.penName],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apple Marketing Spend Rose 16% FY2023–FY2026 | Novandri",
    description:
      "Selling and marketing expense as a share of revenue, using Apple SEC XBRL facts for four fiscal years.",
  },
};

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026#article`,
    headline: "Apple Marketing Spend as Share of Revenue, FY2023 to FY2026",
    description: "Selling and marketing expense as a share of revenue, using Apple SEC XBRL facts for four fiscal years.",
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.author.penName,
      url: site.url,
    },
    publisher: { "@type": "Person", name: site.author.penName },
    mainEntityOfPage: `${site.url}/data-analytics/notes/apple-marketing-spend-fy2026`,
    image: `${site.url}/images/data-notes/apple-marketing-spend-fy2026-1.png`,
  };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link
        href="/data-analytics"
        className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden>←</span> All data analytics work
      </Link>
      <header className="mt-9">
        <p className="page-eyebrow">Data note</p>
        <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">
          Apple Marketing Spend as Share of Revenue, FY2023 to FY2026
        </h1>
        <p className="page-subtitle mt-4 text-[16px]">
          Selling and marketing expense as a share of revenue, using Apple SEC XBRL facts for four fiscal years.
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
          Source: SEC XBRL company facts. Retrieved 2026-11-30. Local draft, not part of the published catalogue.
        </p>
      </header>
      <div className="prose prose-lg prose-article mt-10 max-w-none">
        <Content />
      </div>
    </div>
  );
}
