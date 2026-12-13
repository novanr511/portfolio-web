import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { cacheLife } from "next/cache";
import { Reveal } from "@/components/reveal";
import { analyticsWork } from "@/lib/data-analytics";

export const metadata: Metadata = {
  title: "Data Analytics",
  description:
    "Data analytics work by Rachmadwipa Novandri: documented case studies and reproducible public-data demos covering sales performance, HR attrition, company finance, and applied machine learning.",
  alternates: { canonical: "/data-analytics" },
  openGraph: {
    title: "Data Analytics: Rachmadwipa Novandri",
    description:
      "Documented projects and reproducible public-data demos in analytics and applied AI.",
    url: "/data-analytics",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analytics: Rachmadwipa Novandri",
    description:
      "Documented projects and reproducible public-data demos in analytics and applied AI.",
  },
};

export const instant = false;

const PAGE_SIZE = 12;

function WorkCard({
  work,
  index,
}: {
  work: (typeof analyticsWork)[number];
  index: number;
}) {
  return (
    <Reveal delay={index * 80}>
      <Link
        href={work.href}
        transitionTypes={["nav-forward"]}
        className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <p className="page-eyebrow">{work.kind}</p>
        <h3 className="mt-3 text-[18px] font-semibold tracking-tight text-foreground group-hover:text-accent">
          {work.name}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">
          {work.summary}
        </p>
        {work.dataset && (
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
            {work.dataset}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-5 text-[13px] font-medium text-accent">
          {work.kind === "Applied project"
            ? "Read the project"
            : work.kind === "Case study"
              ? "Read the case study"
              : work.kind === "Data note"
                ? "Read the data note"
                : "Read the analysis"}
        </span>
      </Link>
    </Reveal>
  );
}

function pageWindow(page: number, total: number): Array<number | string> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, total, page - 1, page, page + 1]);
  const values = [...keep].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: Array<number | string> = [];
  let prev = 0;
  for (const n of values) {
    if (prev && n - prev > 1) out.push("…");
    out.push(n);
    prev = n;
  }
  return out;
}

function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const items = pageWindow(page, totalPages);
  return (
    <nav className="mt-10 flex flex-wrap items-center gap-2" aria-label="Data analytics pagination">
      {page > 1 ? (<Link href={`/data-analytics?page=${page - 1}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Previous</Link>) : (<span className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] text-muted opacity-50">Previous</span>)}
      {items.map((item, i) => typeof item === "string" ? (<span key={`gap-${i}`} className="px-1 text-[13px] text-muted">{item}</span>) : item === page ? (<span key={item} aria-current="page" className="inline-flex min-h-11 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-accent-contrast">{item}</span>) : (<Link key={item} href={`/data-analytics?page=${item}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{item}</Link>))}
      {page < totalPages ? (<Link href={`/data-analytics?page=${page + 1}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] font-medium text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Next</Link>) : (<span className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[13px] text-muted opacity-50">Next</span>)}
    </nav>
  );
}

async function getAnalyticsPage(requested: number) {
  'use cache';
  cacheLife('hours');

  const applied = analyticsWork.filter((w) => w.kind === "Applied project");
  const caseStudies = analyticsWork.filter((w) => w.kind === "Case study");
  const publicData = analyticsWork.filter(
    (w) => w.kind === "Public-data demo" || w.kind === "Data note"
  );
  const totalPages = Math.max(1, Math.ceil(publicData.length / PAGE_SIZE));
  const page = Math.min(Math.max(Math.trunc(requested), 1), totalPages);
  const pageItems = publicData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return { applied, caseStudies, pageItems, page, totalPages };
}

export default async function DataAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const rawPage = (await searchParams).page;
  const requested = Array.isArray(rawPage) ? Number(rawPage[0]) : Number(rawPage);
  const safeRequested = Number.isFinite(requested) ? Math.max(Math.trunc(requested), 1) : 1;
  const { applied, caseStudies, pageItems, page, totalPages } = await getAnalyticsPage(safeRequested);

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
        <Reveal>
          <p className="page-eyebrow">Data analytics</p>
          <h1 className="page-title mt-5">From data to a decision you can defend.</h1>
          <p className="page-subtitle mt-5 max-w-2xl">
            Documented projects and demos computed from public datasets. Each
            card links to a write-up with its sources and limitations.
          </p>
        </Reveal>

        {applied.length > 0 && (
          <section className="mt-12" aria-label="Applied analytics projects">
            <Reveal>
              <p className="page-eyebrow">Applied project</p>
              <h2 className="page-title mt-3 text-[28px]">Work on a real, multi-table dataset</h2>
              <p className="page-subtitle mt-3 max-w-2xl">
                SQL, a modelled dataset, tested queries, and a decision memo with
                an explicit counterfactual limit.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {applied.map((work, i) => (
                <WorkCard key={work.slug} work={work} index={i} />
              ))}
            </div>
          </section>
        )}

        <section className="page-band mt-16 -mx-6 px-6 py-11" aria-label="Analytics case studies">
          <Reveal>
            <p className="page-eyebrow">Shipped work</p>
            <h2 className="page-title mt-3 text-[28px]">Case studies</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {caseStudies.map((work, i) => (
              <WorkCard key={work.slug} work={work} index={i} />
            ))}
          </div>
        </section>

        <section className="mt-20" aria-label="Public-data demos">
          <Reveal>
            <p className="page-eyebrow">Reproducible demos</p>
            <h2 className="page-title mt-3 text-[28px] sm:text-[34px]">
              Analytics on public data
            </h2>
            <p className="page-subtitle mt-4 max-w-2xl">
              Each subject has its own page with methodology, computed figures,
              charts, and what the data cannot support.
            </p>
            <Link href="/data-analytics/data-story" className="mt-4 inline-flex min-h-11 items-center text-[13px] font-medium text-accent hover:underline">View all data stories</Link>
          </Reveal>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((work, i) => (
              <WorkCard key={work.slug} work={work} index={i} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} />
        </section>

        <Reveal>
          <div className="editorial-card mt-20 rounded-2xl border border-border bg-surface px-7 py-8">
            <h2 className="page-title text-[24px]">Want the full method?</h2>
            <p className="page-subtitle mt-2 max-w-xl text-[14px]">
              Each demo names its public dataset and documents the exact
              figures on its own page. Ask for the code or the working notes.
            </p>
            <a
              href="mailto:novandri511@gmail.com"
              className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Email me
            </a>
          </div>
        </Reveal>
      </div>
    </ViewTransition>
  );
}
