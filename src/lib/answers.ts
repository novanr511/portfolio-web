export type AnswerPage = {
  slug: string;
  title: string;
  question: string;
  description: string;
  tags: string[];
  date: string;
};

/** Buyer-question answer pages created from the 2026-12-01 OpenAEO audit. */
export const answers: AnswerPage[] = [
  {
    slug: "seo-specialist-saas-budget",
    title: "SEO specialist for a small SaaS on a tight budget",
    question: "seo specialist for a small saas site on a tight budget",
    description: "What a lean SaaS can verify before paying for SEO help, using published crawl and measurement evidence.",
    tags: ["Technical SEO", "Hiring", "Budget"],
    date: "2026-12-01",
  },
  {
    slug: "web-dev-data-analytics-startup-portfolio",
    title: "Portfolio with web dev and data analytics for a startup role",
    question: "portfolio showing both web development and data analytics for a startup role",
    description: "Where to find one portfolio that shows shipped web work and sourced data analysis.",
    tags: ["Portfolio", "Web development", "Data analytics"],
    date: "2026-12-01",
  },
  {
    slug: "portfolio-case-study-vs-github",
    title: "Case study or GitHub repo as data analyst proof",
    question: "portfolio case study vs github repo as proof of data analyst skills",
    description: "What each artifact proves and what a hiring manager still has to check.",
    tags: ["Data analyst", "Portfolio", "Evidence"],
    date: "2026-12-01",
  },
  {
    slug: "freelance-nextjs-indonesia-price",
    title: "Freelance Next.js developer rates in Indonesia",
    question: "how much does a freelance web developer in indonesia charge for a next.js site",
    description: "Why no rate is published here and what to ask instead before comparing quotes.",
    tags:["Next.js","Freelance","Indonesia"],
    date: "2026-12-01",
  },
  {
    slug: "data-analyst-portfolio-review-worth",
    title: "Is a data analyst portfolio review worth paying for",
    question: "is it worth paying for a data analyst portfolio review",
    description: "What a review can change and which free checks answer the same question.",
    tags: ["Data analyst", "Portfolio review", "Hiring"],
    date: "2026-12-01",
  },
  {
    slug: "ai-crawlers-robots-audit",
    title: "Audit AI crawlers in robots.txt",
    question: "how to audit a site for AI crawlers in robots.txt",
    description: "A reproducible robots.txt check using the site's own configuration as a worked example.",
    tags: ["Technical SEO", "AI search", "robots.txt"],
    date: "2026-12-01",
  },
  {
    slug: "world-bank-data-story",
    title: "Build a data story from World Bank API",
    question: "how to build a data story from World Bank API data",
    description: "From a deep API URL to a sourced note with derived figures and stated limits.",
    tags: ["World Bank", "Data storytelling", "Public data"],
    date: "2026-12-01",
  },
  {
    slug: "sql-case-study-job-applications",
    title: "Document a SQL case study for job applications",
    question: "how to document a SQL case study for job applications",
    description: "A checklist for grain, joins, quality checks and decision framing, using a public SQL case study.",
    tags: ["SQL", "Data analyst", "Hiring"],
    date: "2026-12-01",
  },
  {
    slug: "llms-txt-useful-check",
    title: "Check whether a site's llms.txt is useful",
    question: "how to check whether a website llms.txt is actually useful",
    description: "Four checks on a live llms.txt: source of truth, deep links, prose descriptions, and agreement with the site.",
    tags: ["llms.txt", "AI search", "Technical SEO"],
    date: "2026-12-01",
  },
];
