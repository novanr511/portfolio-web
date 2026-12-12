"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { storyLenses, storyTopics, type StoryItem } from "@/lib/data-story-curation";

function chipClass(active: boolean) {
  return (
    "inline-flex min-h-11 items-center rounded-full border px-4 text-[13px] font-medium " +
    (active
      ? "border-accent bg-accent text-accent-contrast"
      : "border-border text-foreground hover:text-accent")
  );
}

function ChipGroup({
  label,
  options,
  value,
  onChange
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={chipClass(value === option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function StoryExplorer({ items }: { items: StoryItem[] }) {
  const [topic, setTopic] = useState("All topics");
  const [lens, setLens] = useState("All approaches");

  const visible = useMemo(
    () =>
      items.filter(
        (item) =>
          (topic === "All topics" || item.topic === topic) &&
          (lens === "All approaches" || item.lens === lens)
      ),
    [items, topic, lens]
  );

  return (
    <div>
      <div className="grid gap-5 rounded-2xl border border-border bg-surface/60 p-5 sm:grid-cols-2">
        <div>
          <p className="page-eyebrow">Topic</p>
          <div className="mt-3">
            <ChipGroup
              label="Filter stories by topic"
              options={["All topics", ...storyTopics]}
              value={topic}
              onChange={setTopic}
            />
          </div>
        </div>
        <div>
          <p className="page-eyebrow">Analytical approach</p>
          <div className="mt-3">
            <ChipGroup
              label="Filter stories by analytical approach"
              options={["All approaches", ...storyLenses]}
              value={lens}
              onChange={setLens}
            />
          </div>
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-[13px] text-muted">
        Showing {visible.length} of {items.length} stories
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((item) => (
          <Link
            key={item.slug}
            href={"/data-analytics/data-story/" + item.slug}
            className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background/70 p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {item.thumbSrc && (
              <Image src={item.thumbSrc} alt={item.thumbAlt ?? ""} width={800} height={450} className="mb-4 aspect-[16/9] w-full rounded-lg object-cover" />
            )}
            <p className="page-eyebrow">{item.topic}</p>
            <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground group-hover:text-accent">
              {item.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.description}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              <span className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-medium text-accent">{item.lens}</span>
              <span className="rounded-full bg-surface px-2 py-0.5 text-[10.5px] font-medium text-muted">{item.eyebrow}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
