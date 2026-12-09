import type { ReactNode } from "react";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { AutoTableOfContents } from "@/components/auto-table-of-contents";

/** Shell for a portfolio-tier case study. Keeps the analyst framing visible. */
export function PortfolioCasePage({
  eyebrow,
  title,
  summary,
  sourceLabel,
  sourceUrl,
  retrievedAt = "2026-11-30",
  children,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
  retrievedAt?: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-14 sm:pt-20">
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_220px] xl:gap-8">
          <aside className="hidden xl:block">
            <AutoTableOfContents />
          </aside>

          <article className="mx-auto max-w-3xl">
            <Reveal>
              <Link
                href="/data-analytics/portfolio"
                className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
              >
                <span aria-hidden>←</span> Data analyst portfolio
              </Link>
            </Reveal>

            <div className="mt-6 xl:hidden">
              <AutoTableOfContents variant="mobile" />
            </div>

            <Reveal delay={60}>
              <header className="mt-9">
                <p className="page-eyebrow">{eyebrow}</p>
                <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">{title}</h1>
                <p className="page-subtitle mt-4 text-[16px]">{summary}</p>
                <p className="mt-5 text-[13.5px] text-muted">
                  Source: {" "}
                  <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                    {sourceLabel}
                  </a>
                  . Retrieved {retrievedAt}.
                </p>
              </header>
            </Reveal>

            <div className="prose prose-lg prose-article mt-10 max-w-none">{children}</div>
          </article>

          <div aria-hidden className="hidden xl:block" />
        </div>
      </div>
    </ViewTransition>
  );
}