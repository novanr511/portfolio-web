import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { ArchiveWork } from "@/lib/data-story-archive";

export function DataStoryCard({ work, index }: { work: ArchiveWork; index: number }) {
  return (
    <Reveal delay={(index % 12) * 30}>
      <Link
        href={work.href}
        className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <p className="page-eyebrow">{work.kind} | {work.domain ?? "Archive"}</p>
        <h3 className="mt-2 font-serif text-[17px] font-semibold leading-snug text-foreground group-hover:text-accent">
          {work.name}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">{work.summary}</p>
        {work.dataset && <p className="mt-2 text-[12px] leading-relaxed text-muted">{work.dataset}</p>}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {work.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-medium text-accent">{tag}</span>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}
