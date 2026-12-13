import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";

const metadata: Metadata = {
  title: "How This Site Works With Data",
  description:
    "How articles, data notes, and data stories on novandri.com are sourced, calculated, and corrected, with sources and limits stated on every page.",
  alternates: { canonical: "/methodology" },
  openGraph: {
    siteName: "Novandri",
    title: "How This Site Works With Data | Novandri",
    description:
      "Named sources, stated periods and units, formulas shown, limits stated, and corrections dated.",
    url: "https://novandri.com/methodology",
  },
};
export { metadata };

const blocks = [
  {
    title: "Articles",
    href: "/articles",
    linkLabel: "Read the articles",
    body: "Long-form pieces are written from named primary sources wherever a number is load-bearing. Each article states its definitions, shows its method, and separates what the evidence shows from what it cannot prove. Synthetic or simulated data is labelled as synthetic on the page, never presented as a measurement.",
  },
  {
    title: "Data notes",
    href: "/data-analytics/data-story",
    linkLabel: "Browse the data note archive",
    body: "A data note starts from one named source file or API, states the period and unit exactly as published, and reproduces the values in a table before any chart. Derived values show their formula next to the result. The retrieval date is on the page, and the underlying dataset is registered where a download is offered.",
  },
  {
    title: "Data stories",
    href: "/data-analytics/data-story/stories",
    linkLabel: "Browse all data stories",
    body: "A data story joins two sourced notes country by country, or reads one indicator across its countries. Countries enter only when a note has at least two numeric observations, paired stories keep only countries present in both series, and each row keeps its own first and latest years. Definitions, seven caveats, questions the story cannot answer, and what would change the reading are part of every story.",
  },
  {
    title: "Datasets and downloads",
    href: "/data",
    linkLabel: "Open the data library",
    body: "Registered datasets carry a source title, source URL, retrieval date, unit, and method note. Downloads serve the file as registered, so a reader can recompute every derived value in the linked note instead of trusting the prose.",
  },
  {
    title: "Corrections",
    href: "/about",
    linkLabel: "About this site",
    body: "Corrections are dated on the page where the number appears, with the old basis stated when a replacement changes a reading. Unsupported claims are withdrawn rather than softened. If a source revises a series, the note says which vintage it used so the difference stays auditable.",
  },
];

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
      <Reveal>
        <p className="page-eyebrow">Methods</p>
        <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">How this site works with data</h1>
        <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
          Every page here is built to be checked. A reader should be able to find the named source, the stated period
          and unit, the formula behind any derived value, and the limits of the claim, without leaving the page.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {blocks.map((block, i) => (
          <Reveal key={block.title} delay={(i % 2) * 80}>
            <section className="h-full rounded-2xl border border-border bg-background/70 p-6">
              <h2 className="text-[19px] font-semibold leading-snug">{block.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{block.body}</p>
              <Link href={block.href} className="mt-4 inline-flex min-h-11 items-center text-[13.5px] font-medium text-accent hover:underline">
                {block.linkLabel}
              </Link>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <section className="mt-12 rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
          <h2 className="text-[20px] font-semibold">What this site does not claim</h2>
          <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted">
            Paired series are placed side by side to be compared, not to claim that one causes the other. A correlation
            is reported as a correlation, a forecast is reported as a projection from a named program, and a search
            index is reported as an index. Where a page cannot answer a question with its own data, it says so in a
            dedicated section instead of filling the gap with prose.
          </p>
        </section>
      </Reveal>
    </div>
  );
}
