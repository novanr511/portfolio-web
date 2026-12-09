"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string; level: number };

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Builds an on-page contents list from the headings already in the document.
 * It works for MDX pages without a separate heading manifest per article, and
 * it highlights the section currently in view.
 */
export function AutoTableOfContents({
  variant = "sidebar",
  selector = ".prose",
}: {
  variant?: "sidebar" | "mobile";
  selector?: string;
}) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (variant === "mobile") return;

    const root = document.querySelector(selector) ?? document.querySelector("article");
    const nodes = Array.from(root?.querySelectorAll("h2, h3") ?? []) as HTMLElement[];
    const seen = new Map<string, number>();
    const next: Heading[] = [];

    for (const node of nodes) {
      const text = (node.textContent ?? "").trim();
      if (!text) continue;
      if (!node.id) {
        const base = slugify(text) || "section";
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        node.id = count === 0 ? base : `${base}-${count}`;
      }
      next.push({ id: node.id, text, level: node.tagName === "H3" ? 3 : 2 });
    }

    setHeadings(next);

    const update = () => {
      let current = next[0]?.id ?? "";
      for (const heading of next) {
        const el = document.getElementById(heading.id);
        if (el && el.getBoundingClientRect().top <= 140) current = heading.id;
      }
      setActiveId(current);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [variant, selector]);

  if (variant === "mobile") {
    return (
      <details className="toc-mobile group rounded-2xl border border-border bg-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 text-[13px] font-medium text-foreground">
          <span>On this page</span>
          <svg aria-hidden viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-muted transition-transform duration-200 group-open:rotate-180">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        <SideList headings={headings} activeId={activeId} mobile />
      </details>
    );
  }

  return (
    <nav aria-label="On this page" className="sticky top-24 rounded-2xl border border-border bg-surface p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Contents</p>
        <span className="text-[11px] tabular-nums text-muted">{Math.round(progress)}%</span>
      </div>
      <div className="mb-4 h-[2px] w-full overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
      <SideList headings={headings} activeId={activeId} />
    </nav>
  );
}

function SideList({
  headings,
  activeId,
  mobile = false,
}: {
  headings: Heading[];
  activeId: string;
  mobile?: boolean;
}) {
  return (
    <ol
      className={`m-0 max-h-[calc(100vh-16rem)] list-none space-y-0.5 overflow-y-auto p-0 pr-1 ${
        mobile ? "border-t border-border px-2.5 py-3" : ""
      }`}
    >
      {headings.map((heading) => (
        <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
          <a
            href={`#${heading.id}`}
            aria-current={heading.id === activeId ? "location" : undefined}
            className={`flex items-start gap-2 rounded-lg px-2.5 py-[7px] text-[12.5px] leading-snug transition-colors ${
              heading.id === activeId
                ? "bg-tint font-medium text-accent"
                : "text-muted hover:bg-tint/60 hover:text-foreground"
            }`}
          >
            {heading.level === 3 && (
              <span aria-hidden className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-current opacity-45" />
            )}
            <span>{heading.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}