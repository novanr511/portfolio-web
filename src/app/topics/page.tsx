import type { Metadata } from "next";
import Link from "next/link";
import { categorySlug, getSortedArticles } from "@/lib/articles";
import { dataStoryCategories } from "@/lib/data-story-archive";

export const metadata: Metadata = {
  title: "Topics A to Z",
  description:
    "Every article category and data story topic on novandri.com, listed A to Z with live counts.",
  alternates: { canonical: "/topics" },
  openGraph: {
    siteName: "Novandri",
    title: "Topics A to Z | Novandri",
    description: "Article categories and data story topics in one index.",
    url: "https://novandri.com/topics",
  },
};

type TopicEntry = { name: string; href: string; kind: string; count: number };

export default async function TopicsPage() {
  const articles = await getSortedArticles();
  const articleCounts = new Map<string, { name: string; count: number }>();
  for (const article of articles) {
    for (const tag of article.tags) {
      const key = categorySlug(tag);
      const existing = articleCounts.get(key);
      if (existing) existing.count += 1;
      else articleCounts.set(key, { name: tag, count: 1 });
    }
  }

  const entries: TopicEntry[] = [
    ...[...articleCounts.entries()].map(([slug, v]) => ({
      name: v.name,
      href: `/articles/category/${slug}`,
      kind: "Articles",
      count: v.count,
    })),
    ...dataStoryCategories().map((c) => ({
      name: c.domain,
      href: `/data-analytics/data-story/${c.slug}`,
      kind: "Data stories",
      count: c.items.length,
    })),
  ];

  const byLetter = new Map<string, TopicEntry[]>();
  for (const entry of entries) {
    const letter = entry.name.charAt(0).toUpperCase();
    const key = /[A-Z]/.test(letter) ? letter : "#";
    const list = byLetter.get(key) ?? [];
    list.push(entry);
    byLetter.set(key, list);
  }
  const letters = [...byLetter.keys()].sort((a, b) => a.localeCompare(b));

  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-14 sm:pt-20">
      <p className="page-eyebrow">Topics</p>
      <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">Topics A to Z</h1>
      <p className="page-subtitle mt-4 max-w-2xl text-[16px]">
        Every article category and data story topic in one index, with live counts from the published archive.
      </p>

      {letters.map((letter) => (
        <section key={letter} className="mt-10 border-t border-border pt-6" aria-label={`Topics starting with ${letter}`}>
          <h2 className="text-[22px] font-semibold">{letter}</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {byLetter.get(letter)!.sort((a, b) => a.name.localeCompare(b.name)).map((entry) => (
              <li key={`${entry.kind}-${entry.href}`}>
                <Link href={entry.href} className="group inline-flex min-h-11 items-baseline gap-2 py-1">
                  <span className="text-[15px] font-medium text-foreground group-hover:text-accent group-hover:underline">{entry.name}</span>
                  <span className="text-[12px] text-muted">{entry.kind} · {entry.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
