import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AutoTableOfContents } from "@/components/auto-table-of-contents";
import { Figure } from "@/components/figure";
import { site } from "@/lib/site";
import type { Story } from "@/lib/data-stories";

const STORY_DATE = "2026-12-08";

const fmt = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 3 });
const signed = (value: number) => (value > 0 ? "+" : "") + fmt(value);
const signedPct = (value: number | null) =>
  value === null ? "n/a" : (value > 0 ? "+" : "") + value.toLocaleString("en-US", { maximumFractionDigits: 2 }) + "%";

const PAIR_LABELS: Record<string, string> = {
  "gdp-pc": "GDP per capita",
  fertility: "Fertility rate",
  "elec-access": "Electricity access",
  unemployment: "Unemployment rate",
  maternal: "Maternal mortality ratio",
  beds: "Hospital beds",
  urban: "Urban population share",
  "power-pc": "Electric power consumption per capita",
  gini: "Gini index",
  co2: "CO2 emissions per capita",
  "elec-access-urban": "Electricity access, urban"
};

const pairLabel = (family: string | undefined) =>
  family ? (PAIR_LABELS[family] ?? family.replace(/-/g, " ")) : "Paired indicator";

export function storyMetadata(story: Story): Metadata {
  const path = "/data-analytics/data-story/" + story.slug;
  return {
    title: story.title,
    description: story.description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      type: "article",
      url: path,
      title: story.title,
      description: story.description,
    },
    twitter: { card: "summary_large_image", title: story.title, description: story.description },
  };
}

export function StoryArticle({ story }: { story: Story }) {
  const { data } = story;
  const path = "/data-analytics/data-story/" + story.slug;
  const canonical = site.url + path;
  const sourceLabels = [...new Map(data.sources.map((source) => [source.label, source])).values()];
  const byLatest = [...data.rows].sort((a, b) => a.last.value - b.last.value);
  const lowest = byLatest[0];
  const highest = byLatest[byLatest.length - 1];
  const observations = data.rows.map((row) => row.points);
  const obsMin = Math.min(...observations);
  const obsMax = Math.max(...observations);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": canonical + "#article",
        headline: story.title,
        description: story.description,
        datePublished: STORY_DATE,
        dateModified: STORY_DATE,
        inLanguage: "en",
        about: { "@type": "Thing", name: story.eyebrow.split("·")[0].trim() },
        author: {
          "@type": "Person",
          "@id": site.url + "/#person",
          name: site.author.penName,
          url: site.url,
        },
        publisher: { "@type": "Person", name: site.author.penName },
        mainEntityOfPage: canonical,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Data analytics", item: site.url + "/data-analytics" },
          { "@type": "ListItem", position: 3, name: "Data story archive", item: site.url + "/data-analytics/data-story" },
          { "@type": "ListItem", position: 4, name: story.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-[1400px] px-6 pb-24 pt-14 sm:pt-20">
        <div className="xl:grid xl:grid-cols-[220px_minmax(0,1fr)_220px] xl:gap-8">
          <aside className="hidden xl:block">
            <AutoTableOfContents />
          </aside>

          <article className="mx-auto max-w-3xl">
        <Link
          href="/data-analytics/data-story"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted hover:text-accent"
        >
          <span aria-hidden>←</span> Data story archive
        </Link>

        <div className="mt-6 xl:hidden">
          <AutoTableOfContents variant="mobile" />
        </div>

        <header className="mt-9">
          <p className="page-eyebrow">Data story</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">{story.h1}</h1>
          <p className="page-subtitle mt-4 text-[16px]">{story.description}</p>
          <div className="mt-6 flex items-center gap-3">
            <Image
              src="/novandri-portrait.jpg"
              alt={"Portrait of " + site.author.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full border border-border object-cover"
            />
            <div>
              <p className="text-[13.5px] font-medium text-foreground">{site.author.name}</p>
              <p className="text-[12.5px] text-muted">{site.author.jobTitle}</p>
            </div>
          </div>
          <p className="mt-5 text-[13.5px] text-muted">
            Published <time dateTime={STORY_DATE}>{new Date(STORY_DATE).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</time> · {story.eyebrow} · built from the{" "}
            <Link href="/data-analytics/data-story" className="underline-offset-4 hover:text-accent hover:underline">
              data note archive
            </Link>
            . Each country row links to its note and primary source.
          </p>
        </header>

        <div className="prose prose-lg prose-article prose-data-note prose-data-story mt-10 max-w-none">
          <h2>In short</h2>
          <p>{story.shortAnswer}</p>
          <p>
            Latest readings run from {fmt(lowest.last.value)} in {lowest.region} to {fmt(highest.last.value)} in{" "}
            {highest.region}, with a median of {fmt(data.summary.latestMedian)}. Values are in {data.unitLabel}.
          </p>

          {story.figure && (
            <>
              <Figure src={story.figure.src} alt={story.figure.alt} caption={story.figure.caption} width={story.figure.width} height={story.figure.height} />
              <p>
                <a href={story.figure.src} download>Download chart image</a>
              </p>
            </>
          )}
          <table>
            <caption>
              {story.tableCaption}
              {data.pairUnitLabel ? " The paired series is in " + data.pairUnitLabel + "." : ""}
            </caption>
            <thead>
              <tr>
                <th scope="col">Country</th>
                <th scope="col">First reading</th>
                <th scope="col">Latest reading</th>
                {data.pairUnitLabel && <th scope="col">{pairLabel(data.pairFamily)} first</th>}
                {data.pairUnitLabel && <th scope="col">{pairLabel(data.pairFamily)} latest</th>}
                {story.showPeak && <th scope="col">Peak</th>}
                <th scope="col">Change</th>
                <th scope="col">Change %</th>
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.slug}>
                  <th scope="row">
                    <Link href={"/data-analytics/notes/" + row.slug}>{row.region}</Link>
                  </th>
                  <td>
                    {fmt(row.first.value)} ({row.first.label})
                  </td>
                  <td>
                    {fmt(row.last.value)} ({row.last.label})
                  </td>
                  {data.pairUnitLabel && (
                    <td>{row.pairFirst ? fmt(row.pairFirst.value) + " (" + row.pairFirst.label + ")" : "n/a"}</td>
                  )}
                  {data.pairUnitLabel && (
                    <td>{row.pairLast ? fmt(row.pairLast.value) + " (" + row.pairLast.label + ")" : "n/a"}</td>
                  )}
                  {story.showPeak && (
                    <td>
                      {fmt(row.peak.value)} ({row.peak.label})
                    </td>
                  )}
                  <td>{signed(row.change)}</td>
                  <td>{signedPct(row.pct)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            {story.sortLabel} Windows differ by country, so each row shows its own first and latest year. Each row
            draws on {obsMin} to {obsMax} observations.
          </p>

          {story.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <h2>Definitions and method</h2>
          {story.definitions.map((definition) => (
            <p key={definition.term}>
              <strong>{definition.term}.</strong> {definition.meaning}
            </p>
          ))}
          <p>
            <strong>How the table is built.</strong> Each row comes from one note. The first reading is the earliest
            observation in that note and the latest is the most recent. Change is latest minus first, and Change % is
            change divided by the first reading. Countries with fewer than two observations are left out. Values are
            rounded to at most three decimals.
          </p>

          <h2>What this page does not claim</h2>
          <ul>
            {story.caveats.map((caveat) => (
              <li key={caveat}>{caveat}</li>
            ))}
          </ul>

          <h2>Questions this page cannot answer</h2>
          <ul>
            {story.cannotAnswer.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>What would change the reading</h2>
          <ul>
            {story.wouldChange.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Sources</h2>
          <ul>
            {sourceLabels.map((source) => (
              <li key={source.label}>
                <a href={source.url} rel="nofollow">
                  {source.label}
                </a>{" "}
                (one linked series shown as an example; every country row above links to its own note)
              </li>
            ))}
          </ul>
          <h2>Data file</h2>
          <ul>
            <li>
              <a href={`/data/story/${story.slug}/download`}>Download story data as CSV</a> (every country row in the table above, with note links)
            </li>
            <li>
              <Link href="/methodology">How this site works with data</Link> (sources, formulas, limits, and corrections)
            </li>
            <li>
              <Link href="/data-analytics/data-story/stories">How the story sets were built</Link> (selection rule for countries and windows)
            </li>
          </ul>
          </div>
        </article>

        <div aria-hidden className="hidden xl:block" />
      </div>
    </div>
    </>
  );
}
