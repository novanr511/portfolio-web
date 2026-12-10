import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Data Analyst Portfolio",
  description:
    "Selected public-data case studies by Rachmadwipa Novandri: business question, method, decision, and impact framing for data analyst roles.",
  alternates: { canonical: "/data-analytics/portfolio" },
  openGraph: {
    title: "Data Analyst Portfolio: Rachmadwipa Novandri",
    description: "Selected source-backed case studies with explicit decisions and reproducible methods.",
    url: "/data-analytics/portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analyst Portfolio: Rachmadwipa Novandri",
    description: "Selected source-backed case studies with explicit decisions and reproducible methods.",
  },
};

const cases = [
  {
    href: "/data-analytics/portfolio/retail-store-inventory",
    title: "Retail store inventory review",
    summary: "Store level stock cover, fast and slow movers, a low coverage review queue, and an Excel workbook with live formulas.",
    tags: ["Excel", "Inventory", "Retail"],
  },
  {
    href: "/data-analytics/portfolio/subscription-churn-retention",
    title: "Subscription churn and retention",
    summary: "Auto-renew, plan length and tenure read against churn, plus where revenue concentrates and what the label cannot support.",
    tags: ["SQL", "Churn", "Subscription"],
  },
  {
    href: "/data-analytics/olist-delivery-risk",
    title: "Olist delivery risk",
    summary: "SQL case study over 99,441 orders: where late-delivery exposure concentrates and which states to review first.",
    tags: ["SQL", "Decision memo", "Public data"],
  },
  {
    href: "/data-analytics/portfolio/energy-access-brief",
    title: "Electricity access brief",
    summary: "Nine countries, eight annual observations: who closed the access gap and where the latest year stalled.",
    tags: ["Cross-country", "World Bank", "Decision"],
  },
  {
    href: "/data-analytics/portfolio/consumer-price-brief",
    title: "Consumer price inflation brief",
    summary: "Peak-to-latest inflation across nine economies, separating sustained decline from renewed pressure.",
    tags: ["Cross-country", "World Bank", "Decision"],
  },
  {
    href: "/data-analytics/portfolio/extreme-poverty-brief",
    title: "Extreme poverty brief",
    summary: "First-to-latest and previous-to-latest comparisons that separate sustained decline from flat or reversed series.",
    tags: ["Cross-country", "World Bank", "Decision"],
  },
  {
    href: "/data-analytics/portfolio/data-library-reproducibility",
    title: "Reproducible data library",
    summary: "How 900 sourced notes and 900 graphics are regenerated from batch manifests and four validation scripts.",
    tags: ["Reproducibility", "Manifests", "Validation"],
  },
];

export default function PortfolioPage() {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
        <Link href="/data-analytics" className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent">
          <span aria-hidden>←</span> Data analytics
        </Link>
        <header className="mt-9">
          <p className="page-eyebrow">Selected work</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Data Analyst Portfolio</h1>
          <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
            Five public-data case studies. Each states a business question, a reproducible method, a decision, and an impact
            frame without inventing a client or a business result.
          </p>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {cases.map((item, i) => (
            <Reveal key={item.href} delay={(i % 4) * 30}>
              <Link href={item.href} className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5">
                <h2 className="text-[16px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
                  {item.title}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.summary}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-medium text-accent">{tag}</span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-[13px] text-muted">
          Full standards: <Link href="/data-analytics/data-story" className="text-accent hover:underline">data story archive</Link>.
        </p>
      </div>
    </ViewTransition>
  );
}
