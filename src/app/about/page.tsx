import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Novandri R.: a Jakarta web developer and SEO specialist who builds source-backed data work for harder decisions, with the method and limits stated on every page.",
  alternates: { canonical: "/about" },
  openGraph: {
    siteName: site.name,
    title: "About — Novandri R.",
    description:
      "Jakarta web developer and SEO specialist building source-backed data work for harder decisions.",
    modifiedTime: "2026-12-09",
  },
};

const focus = [
  {
    title: "Web Platforms",
    description:
      "Production websites and platforms built on Next.js and React — fast, accessible, and maintainable. Years of WordPress work when a real editorial workflow is what the team needs.",
    tags: ["Next.js", "React", "WordPress", "TypeScript", "Tailwind"],
  },
  {
    title: "SEO & Web Performance",
    description:
      "Technical SEO as an engineering discipline — crawled, indexed, and fast. I've done it for the Ministry of Health of Indonesia and dozens of client sites, and I bring the same measurement mindset to Core Web Vitals.",
    tags: ["Technical SEO", "Core Web Vitals", "Caching", "Structured Data"],
  },
  {
    title: "Data Science & AI (in progress)",
    description:
      "The current chapter: Python and pandas fluency, classical ML with scikit-learn, and applied AI systems — RAG pipelines, evaluations, and agents with LangChain and LangGraph.",
    tags: ["Python", "scikit-learn", "RAG", "LangGraph", "Pandas"],
  },
];

const evidence = [
  {
    kind: "Case study",
    title: "BTC Monthly ML",
    note: "133 out-of-sample months. The honest baseline beat the model — and I published the negative result.",
    href: "/projects/btc-monthly-ml",
  },
  {
    kind: "Case study",
    title: "Maison — Ecommerce WordPress Theme",
    note: "A bespoke theme built from an empty folder, with a live demo that runs straight from the repo.",
    href: "/projects/maison-wordpress-theme",
  },
  {
    kind: "Build log",
    title: "RAG Research Agent",
    note: "Lexical retrieval, LangGraph and a number audit — what consistency checks can and cannot prove.",
    href: "/projects/rag-research-agent",
  },
  {
    kind: "Portfolio",
    title: "Data analyst portfolio",
    note: "Five case studies with a business question, reproducible method, decision and impact framing.",
    href: "/data-analytics/portfolio",
  },
  {
    kind: "Essay",
    title: "Why I killed 966 articles",
    note: "The first-hand account of the same decision, and the self-referential tell that triggered it.",
    href: "/articles/why-i-killed-966-articles",
  },
];

export default function AboutPage() {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": site.url + "/about#webpage",
            url: site.url + "/about",
            name: "About",
            dateModified: "2026-12-09",
            author: { "@type": "Person", "@id": site.url + "/#person" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:pt-24">
        <Reveal>
          <p className="page-eyebrow">03 / About</p>
          <h1 className="page-title mt-5">About</h1>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-start lg:gap-14">
            <div className="order-last max-w-2xl space-y-5 text-[16px] leading-relaxed text-muted lg:order-first">
              <p>
                I&apos;m {site.author.name}, based in {site.location}.
                I&apos;ve been building for the web since 2020 — starting as a
                freelance WordPress developer, then working with studios, law
                firms, and startups, alongside technical support and SEO roles
                at Niagahoster and the Ministry of Health of Indonesia.
              </p>
              <p>
                That SEO work quietly changed how I think: rankings are just
                measurement, content, and engineering discipline compounded
                over time. At some point the most interesting part of the job
                stopped being the framework and started being the data — so I
                made the transition deliberate. I&apos;m now learning data
                science and applied AI in public, building retrieval-augmented
                systems, training classical ML models, and writing about
                everything that breaks along the way.{" "}
                <Link
                  href="/articles"
                  transitionTypes={["nav-forward"]}
                  className="font-medium text-accent hover:underline"
                >
                  The articles
                </Link>{" "}
                are that learning process, distilled.
              </p>
              <p>
                My conviction is that the best AI engineers come from exactly
                this path: people who have shipped production web software, who
                understand how search and measurement actually work, and who
                now aim that discipline at a stack that badly needs it.
                Lifelong learning is the whole method — the rest is just
                repertoire.
              </p>
            </div>

            <div className="order-first lg:order-last">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src="/novandri-portrait.jpg"
                  alt={`Portrait of ${site.author.name}`}
                  width={374}
                  height={472}
                  priority
                  sizes="(max-width: 1024px) 100vw, 290px"
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[12px] text-muted">
                {site.author.name} — {site.location}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="page-band mt-14 -mx-6 px-6 py-12">
          <Reveal>
            <p className="page-eyebrow">Why this site exists</p>
            <h2 className="page-title mt-3 text-[28px]">Evidence before instinct</h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                I built novandri.com around one idea: a hard decision should start from evidence, not from a hunch, a hunch dressed as experience, or the fact that someone is close to the person deciding. Data does not make the decision for you. It makes the guess smaller, and it shows which part of the guess is still yours.
              </p>
              <p>
                That is why every page here follows the same shape. It names the source. It states the period and the unit. It shows the formula behind any number I calculated. It says what the number cannot prove. When a dataset is synthetic or simulated, the page says so in the first paragraph. When a source changes, I update the page and record the date.
              </p>
              <p>
                I am obsessive about that last part. I would rather publish a negative result, or withdraw an unsupported claim, than keep a clean story built on a number I cannot trace. If you find a figure here that does not meet that standard, tell me and I will correct it.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="page-band mt-14 -mx-6 px-6 py-12">
          <Reveal>
            <p className="page-eyebrow">Method</p>
            <h2 className="page-title mt-3 text-[28px]">How I work with data</h2>
            <p className="page-subtitle mt-2 max-w-2xl text-[14px]">
              Four checks run before any number becomes a claim. Each one has a page on this site that shows it in practice.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Name the source",
                text: "Every figure starts from a source I can link. Retrieval date and unit go on the same page.",
                href: "/data",
                cta: "Open data library",
              },
              {
                step: "02",
                title: "State the grain",
                text: "One row means one thing. I say whether it is a country year, a store product day, or an order item.",
                href: "/data-analytics/portfolio/retail-store-inventory",
                cta: "See a stated grain",
              },
              {
                step: "03",
                title: "Show the method",
                text: "Cleaning rules, formulas and thresholds are written down so a reviewer can repeat the calculation.",
                href: "/data-analytics/portfolio",
                cta: "Read the case studies",
              },
              {
                step: "04",
                title: "State the limits",
                text: "A number is not a verdict. Every page says what the data cannot answer and what would change the reading.",
                href: "/data-analytics/data-story/stories",
                cta: "Browse data stories",
              },
            ].map((item) => (
              <Reveal key={item.step}>
                <Link
                  href={item.href}
                  className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent/40 hover:bg-tint"
                >
                  <span className="text-[11px] font-medium uppercase tracking-wide text-accent">{item.step}</span>
                  <h3 className="mt-2 text-[16px] font-semibold tracking-tight text-foreground group-hover:text-accent">{item.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-auto pt-4 text-[12px] font-medium text-accent">{item.cta} →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="page-band mt-14 -mx-6 px-6 py-12">
          <Reveal>
            <p className="page-eyebrow">Focus</p>
            <h2 className="page-title mt-3 text-[28px]">Where the work happens</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {focus.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="editorial-card flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
                  {item.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-background px-2.5 py-0.5 text-[11px] font-medium text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
          </div>
        </div>

        <div className="page-band mt-14 -mx-6 px-6 py-12">
          <Reveal>
            <p className="page-eyebrow">Evidence</p>
            <h2 className="page-title mt-3 text-[28px]">Proof, not adjectives</h2>
            <p className="page-subtitle mt-2 max-w-2xl text-[14px]">
              The work I claim is written down. These are the case studies and the
              essay behind the claims — including the results that went against me.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {evidence.map((item, i) => (
              <Reveal key={item.href} delay={i * 60}>
                <Link
                  href={item.href}
                  transitionTypes={["nav-forward"]}
                  className="editorial-card group flex h-full flex-col rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent/40 hover:bg-tint"
                >
                  <span className="text-[11px] font-medium uppercase tracking-wide text-accent">
                    {item.kind}
                  </span>
                  <p className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground group-hover:text-accent">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                    {item.note}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="editorial-card mt-14 rounded-2xl border border-border bg-surface px-7 py-8">
            <h2 className="page-title text-[24px]">Get in touch</h2>
            <p className="page-subtitle mt-2 max-w-xl text-[14px]">
              Whether it&apos;s web development, SEO, a data science role, or
              something at the intersection, I&apos;d love to hear from you.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-medium text-accent-contrast transition-colors hover:bg-accent-strong"
              >
                Email ↗
              </a>
              <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-medium text-accent-contrast transition-colors hover:bg-accent-strong"
              >
                WhatsApp ↗
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-5 py-2.5 text-[13.5px] font-medium text-accent-contrast transition-colors hover:bg-accent-strong"
              >
                LinkedIn ↗
              </a>
              <a
                href={site.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-5 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </ViewTransition>
  );
}
