import type { Metadata } from "next";
import Link from "next/link";
import { allStories } from "@/lib/data-stories";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Plain definitions of the measures used across the data stories on novandri.com, each linked to a story that uses the term.",
  alternates: { canonical: "/glossary" },
  openGraph: {
    siteName: "Novandri",
    title: "Glossary | Novandri",
    description: "Definitions used in the data stories, with the story behind each term.",
    url: "https://novandri.com/glossary",
  },
};

type GlossaryEntry = {
  term: string;
  meaning: string;
  storySlug: string;
  storyTitle: string;
  count: number;
};

export default function GlossaryPage() {
  const byKey = new Map<string, GlossaryEntry>();
  for (const story of allStories()) {
    for (const def of story.definitions) {
      const key = `${def.term.toLowerCase()}|${def.meaning.toLowerCase()}`;
      const existing = byKey.get(key);
      if (existing) existing.count += 1;
      else
        byKey.set(key, {
          term: def.term,
          meaning: def.meaning,
          storySlug: story.slug,
          storyTitle: story.title,
          count: 1,
        });
    }
  }
  const entries = [...byKey.values()].sort((a, b) => a.term.localeCompare(b.term));

  const byLetter = new Map<string, GlossaryEntry[]>();
  for (const entry of entries) {
    const letter = entry.term.charAt(0).toUpperCase();
    const key = /[A-Z]/.test(letter) ? letter : "#";
    const list = byLetter.get(key) ?? [];
    list.push(entry);
    byLetter.set(key, list);
  }
  const letters = [...byLetter.keys()].sort((a, b) => a.localeCompare(b));

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
      <p className="page-eyebrow">Glossary</p>
      <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Terms used in the data stories</h1>
      <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
        {entries.length} definitions collected from the published data stories. Each definition links to one story
        that uses the term in exactly this sense, and the count shows how many stories use the same wording.
      </p>

      <nav aria-label="Glossary letters" className="mt-8 flex flex-wrap gap-1.5">
        {letters.map((letter) => (
          <a
            key={letter}
            href={`#glossary-${letter.toLowerCase()}`}
            className="inline-flex min-h-9 items-center rounded-full border border-border px-3 text-[13px] font-medium text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            {letter}
          </a>
        ))}
      </nav>

      {letters.map((letter) => (
        <section key={letter} id={`glossary-${letter.toLowerCase()}`} className="mt-10 border-t border-border pt-6" aria-label={`Terms starting with ${letter}`}>
          <h2 className="text-[22px] font-semibold">{letter}</h2>
          <dl className="mt-4 space-y-5">
            {byLetter.get(letter)!.map((entry) => (
              <div key={`${entry.term}-${entry.meaning}`} className="max-w-3xl">
                <dt className="text-[15px] font-semibold">{entry.term}</dt>
                <dd className="mt-1 text-[14px] leading-relaxed text-muted">{entry.meaning}</dd>
                <dd className="mt-1 text-[12.5px] text-muted">
                  Used in{" "}
                  <Link href={`/data-analytics/data-story/${entry.storySlug}`} className="font-medium text-accent hover:underline">
                    {entry.storyTitle}
                  </Link>
                  {entry.count > 1 ? ` and ${entry.count - 1} more stor${entry.count === 2 ? "y" : "ies"} with the same wording` : ""}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
