import type { ReactNode } from "react";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";

/** Shell for a portfolio-tier case study. Keeps the analyst framing visible. */
export function PortfolioCasePage({
  eyebrow,
  title,
  summary,
  sourceLabel,
  sourceUrl,
  children,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
        <Reveal>
          <Link
            href="/data-analytics/portfolio"
            className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
          >
            <span aria-hidden>←</span> Data analyst portfolio
          </Link>
        </Reveal>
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
              . Retrieved 2026-11-30.
            </p>
          </header>
        </Reveal>
        <div className="prose prose-lg prose-article mt-10 max-w-none">{children}</div>
      </div>
    </ViewTransition>
  );
}
