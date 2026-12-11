/**
 * Topic descriptions for article category pages.
 *
 * Keyed by the exact tag name used in article frontmatter. Categories without
 * an entry get a description derived from the topics they co-occur with, so no
 * page falls back to a generic "articles about X" line.
 */
export const categoryIntros: Record<string, string> = {
  Evaluation:
    "How to judge a result before you act on it: baselines, holdouts, metrics, and the difference between a check that passes and a claim that holds.",
  "Data Engineering":
    "Pipelines, schemas and data quality, and the choices that decide whether a number can be reproduced from its source.",
  "Machine Learning":
    "Models, training and the gap between an offline score and a decision made in production.",
  "Technical SEO":
    "How search engines fetch, render and index a page, and what can be verified from the request path before editing anything.",
  Career:
    "Moving between roles and industries, showing depth and breadth, and treating a job search as an evidence problem rather than a title problem.",
  Crawlability:
    "Robots rules, crawl budgets, redirects and canonical signals: what a crawler can actually see, and what it does with it.",
  RAG:
    "Retrieval-augmented generation: chunking, ranking, grounding, and how to evaluate what a model was given as well as what it answered.",
  "Web Performance":
    "Core Web Vitals, what field data decides, and where lab data can only diagnose.",
  "AI Search":
    "How answer engines cite, summarise and mention sources, and which claims a citation can and cannot support.",
  Method:
    "Research and analysis choices: definitions, assumptions, comparators, and the limits of a result.",
  Marketing:
    "Positioning, channels and the measurement that tells you whether a campaign changed a decision or only generated activity.",
  Retail:
    "Assortment, inventory, pricing and the unit economics behind shelf decisions.",
  Operations:
    "Processes, capacity, handoffs, and the real cost of coordinating work.",
  AI:
    "What AI systems can and cannot do, and where a human decision still belongs.",
  Finance:
    "Reading statements, ratios, valuation and risk without treating a number as a verdict.",
  "Structured Data":
    "Schema markup, JSON-LD, and what search and answer systems can actually parse.",
  Measurement:
    "Metrics, denominators and attribution: what a number records and what it leaves out.",
  Business:
    "Strategy, economics and the choices that decide whether a business model holds.",
  Strategy:
    "Positioning, trade-offs, and the difference between operational improvement and durable advantage.",
  Technology:
    "How the systems behind the web work, from hardware and protocols to the software that uses them.",
  Engineering:
    "Design, reliability and the trade-offs in building software that has to operate.",
  Industry:
    "Sector patterns and where an industry's economics actually bite.",
  Governance:
    "Rules, accountability and the evidence behind decisions made at scale.",
  Security:
    "Threats, controls, and what a security claim can actually establish.",
  "Decision Making":
    "Structuring a choice: the question, the owner, the evidence, and the condition that would reverse it.",
  Analytics:
    "Turning data into a decision, with the population, period and denominator stated.",
  Product:
    "What a product should decide, what users actually do, and how to tell a real need from a feature request.",
  Growth:
    "Acquisition, activation and retention loops read against a baseline rather than a dashboard.",
  "Demand Generation":
    "Building a market before a buyer is ready, and separating that work from lead capture.",
  Branding:
    "Identity, voice and recognition, and what a brand claim can be checked against.",
  Positioning:
    "The comparison a buyer makes, the alternative you refuse, and the difference that is defensible.",
  Investing:
    "Reading an investment through its assumptions, costs and risks rather than its headline return.",
  "Supply Chain":
    "Sourcing, inventory and fulfilment decisions, and where their costs actually land.",
  Reliability:
    "Keeping a system working under failure, and measuring what users actually experience.",
  Risk:
    "Naming an exposure, pricing it, and recording what remains after the control.",
  Inventory:
    "Stock as service, cash and a bet on future value, balanced per item rather than in total.",
  Merchandising:
    "What gets shown, in what order, and why a catalogue decision is a customer decision.",
  Content:
    "Writing that answers a real question, keeps its evidence attached, and survives being cut into a snippet.",
  SEO:
    "Discoverability as a technical and editorial problem, measured from the request path up.",
  Data:
    "Datasets, their provenance, and what a figure can support once its source is named.",
  Explanation:
    "Making a mechanism legible without hiding the uncertainty behind it.",
  WordPress:
    "Themes, plugins and the operational choices of running a site on WordPress.",
  "E-commerce":
    "Catalogue, checkout and the economics of selling online.",
  Management:
    "Deciding through other people: hiring, feedback, and the systems that outlast one manager.",
  Verified:
    "Claims that survived a check: what was verified, against which source, and what the check could not cover.",
  "Inventory Management":
    "Stock as service, cash and risk: how much to hold, where, and what a reorder rule can actually decide.",
  "Sell-in":
    "Channel demand from the order side: what a shipment to a retailer proves, and what it hides until sell-out data arrives.",
  "Data Analytics":
    "From a dataset to a decision: definitions, baselines, and the limits of a result.",
  Quality:
    "Checks that decide whether a result can be trusted: data quality, code review, earnings quality and regression checks, and what a passing check cannot prove.",
  Software:
    "Building and buying software: licences, build-or-buy decisions, technical debt, code review and the economics of AI-assisted development.",
  SRE:
    "Site reliability engineering (SRE): service-level objectives, error budgets, observability, postmortems and on-call, stated against published practice.",
  Communication:
    "Making a decision legible to other people: decision memos, executive briefings, technical writing and crisis messages prepared before they are needed.",
  Influencers:
    "Audience building without vanity metrics: personal branding you can prove, social distribution, newsletters, community and podcasts, judged by reachable people.",
};

/**
 * Editorial titles for category pages. A category without an entry gets a
 * plain but specific fallback, never the bare "<name> articles".
 */
export const categoryTitles: Record<string, string> = {
  Evaluation: "Evaluation: judging a result before acting",
  "Data Engineering": "Data Engineering: pipelines and data quality",
  "Machine Learning": "Machine Learning: models and production gaps",
  "Technical SEO": "Technical SEO: crawling, rendering, indexing",
  Career: "Career: switching roles and industries",
  Crawlability: "Crawlability: robots, budgets and redirects",
  "Web Performance": "Web Performance: what Core Web Vitals decide",
  RAG: "RAG: retrieval, ranking and grounding",
  "AI Search": "AI Search: how answer engines cite sources",
  "Structured Data": "Structured Data: schema that actually parses",
  WordPress: "WordPress: themes, plugins and operations",
  Retail: "Retail: assortment, inventory and shelf economics",
  Operations: "Operations: process, capacity, coordination",
  Strategy: "Strategy: positioning, trade-offs, advantage",
  Industry: "Industry: sector patterns and economics",
  Technology: "Technology: how the systems behind the web work",
  Marketing: "Marketing: positioning, channels, measurement",
  Measurement: "Measurement: metrics, denominators, attribution",
  Business: "Business: strategy, economics and models",
  "Inventory Management": "Inventory: stock, cash and service level",
  "Sell-in": "Sell-in vs sell-out: channel demand",
  Verified: "Verified: claims checked against a source",
  Engineering: "Engineering: design, reliability, trade-offs",
  Merchandising: "Merchandising: what gets shown and why",
  "Data Analytics": "Data Analytics: from data to a decision",
  "E-commerce": "E-commerce: catalogue, checkout, economics",
  Finance: "Finance: statements, ratios and risk",
  Quality: "Quality: checks that decide what can be trusted",
  Software: "Software: build, buy, licences and technical debt",
  SRE: "SRE: reliability, error budgets and observability",
  Communication: "Communication: memos, briefings and technical writing",
  Influencers: "Influencers: audience building you can prove",
};

export function categoryTitle(category: string): string {
  return categoryTitles[category] ?? `${category}: articles and data notes`;
}

/** A description that names the category's neighbours when no entry exists. */
export function fallbackCategoryIntro(category: string, topics: string[]): string {
  const neighbours =
    topics.length > 0
      ? ` It usually sits alongside ${topics.join(", ")}.`
      : "";
  return `Writing on ${category.toLowerCase()}.${neighbours} Each piece states its sources and what it does not claim.`;
}
