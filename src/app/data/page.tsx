import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { getDatasets } from "@/lib/data-library";

export const instant = false;

export const metadata: Metadata = {
  title: "Open Data Library",
  description:
    "Free, source-backed datasets with provenance, units, periods, downloads, and data stories by Rachmadwipa Novandri.",
  alternates: { canonical: "/data" },
  openGraph: {
    title: "Open Data Library: Rachmadwipa Novandri",
    description: "Free datasets with primary sources, provenance and downloadable files.",
    url: "/data",
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Data Library: Rachmadwipa Novandri",
    description: "Free datasets with primary sources, provenance and downloadable files.",
  },
};

function DomainLink({ label, active }: { label: string; active: boolean }) {
  const href = active ? "/data" : "/data?domain=" + encodeURIComponent(label);
  return (
    <Link
      href={href}
      className={
        "inline-flex min-h-11 items-center rounded-full border px-4 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent " +
        (active ? "border-accent bg-accent text-accent-contrast" : "border-border text-foreground hover:text-accent")
      }
    >
      {label}
    </Link>
  );
}

export default async function DataLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string | string[] }>;
}) {
  const datasets = await getDatasets();
  const raw = (await searchParams).domain;
  const domain = Array.isArray(raw) ? raw[0] : raw;
  const domains = Array.from(new Set(datasets.map((d) => d.domain))).sort();
  const visible = domain ? datasets.filter((d) => d.domain === domain) : datasets;

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
        <Reveal>
          <p className="page-eyebrow">Open data</p>
          <h1 className="page-title mt-5">Data you can check, quote, and download.</h1>
          <p className="page-subtitle mt-5 max-w-2xl">
            Each dataset names its primary source, unit, period, and retrieval date. Files are free and no login is required.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2" aria-label="Filter datasets by domain">
          <DomainLink label="All" active={!domain} />
          {domains.map((item) => (
            <DomainLink key={item} label={item} active={domain === item} />
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {visible.map((dataset, index) => (
            <Reveal key={dataset.id} delay={index * 70}>
              <article className="editorial-card flex h-full flex-col rounded-2xl border border-border bg-background/70 p-6">
                <p className="page-eyebrow">{dataset.domain}</p>
                <h2 className="mt-3 text-[18px] font-semibold tracking-tight text-foreground">
                  <Link href={"/data/" + dataset.id} className="hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                    {dataset.title}
                  </Link>
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">
                  {dataset.source_title}. {dataset.period_start} to {dataset.period_end}.
                </p>
                <div className="mt-auto flex flex-wrap gap-3 pt-5 text-[13px] font-medium text-accent">
                  <Link href={"/data/" + dataset.id}>Read the dataset</Link>
                  <a href={"/data/download/" + dataset.id}>Download CSV</a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
