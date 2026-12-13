import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { HomeMarquee } from "@/components/home-marquee";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/article-card";
import { ProjectCard } from "@/components/project-card";
import { categorySlug, getSortedArticles } from "@/lib/articles";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { allStories } from "@/lib/data-stories";
import { storyThumbs } from "@/lib/story-thumbs";

/** Article inventory is read from the filesystem at render time */
export const instant = false;

/** Home page JSON-LD: Person, WebSite identity lives in the root layout */
function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.author.penName,
        jobTitle: site.author.jobTitle,
        url: site.url,
        description: site.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jakarta",
          addressCountry: "ID",
        },
        sameAs: [site.social.github, site.social.linkedin],
      },
    ],
  };
}

export default async function Home() {
  const articles = await getSortedArticles();
  const latest = articles.slice(0, 3);
  const featuredStory = allStories().find((s) => s.slug === "extreme-poverty-who-cut-it-fastest");
  const featuredStoryThumb = featuredStory ? storyThumbs[featuredStory.slug] : undefined;
  const featured = projects.filter((p) => p.featured);

  const topicCounts = new Map<string, number>();
  for (const article of articles) {
    for (const tag of article.tags) {
      topicCounts.set(tag, (topicCounts.get(tag) ?? 0) + 1);
    }
  }
  // Topics come only from tags on the curated articles, ranked by frequency.
  // No hand-injected topics: a tag with zero curated articles never appears.
  const topics = [...topicCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([tag]) => tag);

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero: identity statement, with a decorative marquee and a real portrait */}
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-stage">
          <HomeMarquee name="Novandri" />

          <div className="home-portrait">
            <Image
              src="/novandri-portrait.jpg"
              alt="Portrait of Novandri"
              width={500}
              height={667}
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 640px) 150px, 250px"
            />
          </div>

          <div className="home-hero-copy">
            <h1 id="home-heading">
              Web developer. SEO specialist. Learning AI in public.
            </h1>
            <p>
              {site.author.name}, based in {site.location}. Building with Next.js
              and WordPress, going deep on data science and applied AI.
            </p>
          </div>

          <div className="home-hero-bar">
            <Link
              href="/articles"
              transitionTypes={["nav-forward"]}
              className="primary"
            >
              Read the writing
            </Link>
            <Link href="/projects" transitionTypes={["nav-forward"]}>
              See the work
            </Link>
            <Link href="/data-analytics/portfolio" transitionTypes={["nav-forward"]}>
              Analyst portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Latest findings: research front page mosaic */}
      <section className="border-b border-border" aria-labelledby="latest-findings-heading">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">
              Research front page
            </p>
            <h2 id="latest-findings-heading" className="mt-4 text-[30px] sm:text-[40px]">
              Latest findings
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latest[0] && (
              <Reveal>
                <Link href={`/articles/${latest[0].slug}`} className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-accent">
                  {latest[0].image && (
                    <Image src={latest[0].image} alt={latest[0].imageAlt ?? ""} width={800} height={450} sizes="(max-width: 768px) 100vw, 400px" className="aspect-[16/9] w-full rounded-lg object-cover" />
                  )}
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Article | {new Date(latest[0].date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                  <h3 className="mt-2 text-[21px] font-semibold leading-snug group-hover:text-accent">{latest[0].title}</h3>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">{latest[0].description}</p>
                </Link>
              </Reveal>
            )}
            {featuredStory && featuredStoryThumb && (
              <Reveal delay={90}>
                <Link href={`/data-analytics/data-story/${featuredStory.slug}`} className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-accent">
                  <Image src={featuredStoryThumb.src} alt={featuredStoryThumb.alt} width={800} height={450} sizes="(max-width: 768px) 100vw, 400px" className="aspect-[16/9] w-full rounded-lg object-cover" />
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Data story | {featuredStory.eyebrow}
                  </p>
                  <h3 className="mt-2 text-[21px] font-semibold leading-snug group-hover:text-accent">{featuredStory.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">{featuredStory.description}</p>
                </Link>
              </Reveal>
            )}
            <Reveal delay={180}>
              <Link href="/data-analytics/notes/bls-data-scientists-pay-employment-may2025" className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-accent">
                <Image src="/images/data-notes/bls-data-scientists-pay-employment-may2025-thumb.webp" alt="Illustration of a data scientist at an office desk with a laptop showing abstract bar shapes, colleagues collaborating around a table with plain document shapes." width={800} height={450} sizes="(max-width: 768px) 100vw, 400px" className="aspect-[16/9] w-full rounded-lg object-cover" />
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Data note | Dec 13, 2026
                </p>
                <h3 className="mt-2 text-[21px] font-semibold leading-snug group-hover:text-accent">Data Scientist Pay and Jobs, May 2025</h3>
                <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-muted">BLS median pay of $120,230 across the full wage distribution, with same-source occupation comparisons and separately sourced growth projections.</p>
              </Link>
            </Reveal>
          </div>

          <div className="mt-12">
            <Reveal>
              <h3 className="text-[20px] font-semibold">Latest data notes</h3>
            </Reveal>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {[
                {
                  href: "/data-analytics/notes/census-btos-business-ai-use-2025-2026",
                  thumb: "/images/data-notes/census-btos-business-ai-use-2025-2026-thumb.webp",
                  alt: "Illustration of small business owners working with friendly robot assistants at bakery, repair shop and clinic counters along a street.",
                  title: "Businesses Using AI in the Last Two Weeks, 2025 to 2026",
                  text: "Census BTOS biweekly series from 17.3 percent to 24.6 percent, with sector and firm size breakdowns.",
                },
                {
                  href: "/data-analytics/notes/nces-data-science-completions-2020-2025",
                  thumb: "/images/data-notes/nces-data-science-completions-2020-2025-thumb.webp",
                  alt: "Illustration of graduates in gowns holding blank diploma scrolls walking down university steps outside a classical university building with abstract chart shapes in the windows.",
                  title: "Data Science Degrees Conferred, 2019-20 to 2024-25",
                  text: "IPEDS first-major awards under CIP 30.7001 by level, where master degrees are the majority in every year shown.",
                },
                {
                  href: "/data-analytics/notes/google-trends-by-region-index-explained",
                  thumb: "/images/data-notes/google-trends-by-region-index-explained-thumb.webp",
                  alt: "Illustration of a stylized globe with glowing search magnifier pins of many sizes across continents and people looking up at them.",
                  title: "Singapore 100, US 41: What Google Trends Country Scores Really Mean",
                  text: "Why region scores are normalized indexes rather than search counts, from eight archived exports.",
                },
              ].map((note, i) => (
                <Reveal key={note.href} delay={i * 90}>
                  <Link href={note.href} className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-accent">
                    <Image src={note.thumb} alt={note.alt} width={800} height={450} sizes="(max-width: 768px) 100vw, 400px" className="aspect-[16/9] w-full rounded-lg object-cover" />
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Data note | Dec 13, 2026</p>
                    <h4 className="mt-2 text-[17px] font-semibold leading-snug group-hover:text-accent">{note.title}</h4>
                    <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">{note.text}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statement: only facts already in site config */}
      <section className="home-statement border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">
              01 / Position
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 max-w-3xl text-[32px] sm:text-[44px]">
              Practical web work, now with machine learning underneath.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">
              {site.description}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <Link
              href="/data-analytics"
              transitionTypes={["nav-forward"]}
              className="mt-7 inline-flex min-h-11 items-center text-[14px] font-medium text-accent transition-opacity hover:opacity-70"
            >
              See the data analytics work
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Work: real featured projects */}
      {featured.length > 0 && (
        <section className="home-work border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">
                02 / Work
              </p>
              <h2 className="mt-6 text-[32px] sm:text-[44px]">Selected project</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {featured.map((project, i) => (
                <Reveal key={project.slug} delay={i * 90}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
            <Reveal>
              <Link
                href="/projects"
                transitionTypes={["nav-forward"]}
                className="mt-8 inline-flex min-h-11 items-center text-[14px] font-medium text-accent transition-opacity hover:opacity-70"
              >
                All projects
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* Focus band: real tags counted from the article bank, shown without numbers */}
      {topics.length > 0 && (
        <section className="home-focus py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: "var(--band-acc)" }}>
                03 / Focus
              </p>
              <h2 className="mt-6 text-[32px] sm:text-[44px]">
                Topics I keep returning to.
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed opacity-80">
                Drawn from the tags on the writing, not from a list of claimed skills.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {topics.map((topic) => (
                  <li key={topic}>
                    <Link
                      href={`/articles/category/${categorySlug(topic)}`}
                      transitionTypes={["nav-forward"]}
                      className="home-topic"
                    >
                      {topic}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* Writing: latest real articles */}
      <section className="home-writing border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">
              04 / Writing
            </p>
            <h2 className="mt-6 text-[32px] sm:text-[44px]">Latest writing</h2>
            <p className="mt-4 text-[15px] text-muted">
              Deep dives on AI, RAG, and agent engineering.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((article, i) => (
              <Reveal key={article.slug} delay={i * 90}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link
              href="/articles"
              transitionTypes={["nav-forward"]}
              className="mt-8 inline-flex min-h-11 items-center text-[14px] font-medium text-accent transition-opacity hover:opacity-70"
            >
              All articles
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Contact: real destinations only */}
      <section className="home-contact">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-accent">
              05 / Contact
            </p>
            <h2 className="mt-6 text-[32px] sm:text-[52px]">Let&apos;s connect.</h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
              Good conversations about the web, SEO, or applied AI are welcome.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-accent-contrast transition-opacity hover:opacity-90"
              >
                LinkedIn
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-border px-6 py-3 text-[14px] font-medium text-foreground transition-colors hover:border-accent/40"
              >
                GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </ViewTransition>
  );
}
