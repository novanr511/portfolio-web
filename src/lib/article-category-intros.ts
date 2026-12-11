/**
 * Topic descriptions for article category pages.
 *
 * Keyed by the exact tag name used in article frontmatter. Categories without
 * an entry get a description derived from the topics they co-occur with, so no
 * page falls back to a generic "articles about X" line.
 */
export const categoryIntros: Record<string, string> = {
  Evaluation:
    "A result only earns the next action when the baseline, the metric and the holdout are stated. Evaluation pieces show that check, and its limits.",
  "Data Engineering":
    "Pipelines break quietly. These pieces cover schemas, release dating and reruns, so a number can be traced back to the source that produced it.",
  "Machine Learning":
    "An offline score is a promise, not a result. Writing here follows models into production, where timing, leakage and drift decide what survives.",
  "Technical SEO":
    "Start where the crawler starts: the request, the response, the render. Technical SEO pieces verify each step before changing a line of code.",
  Career:
    "Changing roles is an evidence problem. Pieces here cover reviews, portfolio proof and industry switches, with the unmeasured parts named plainly.",
  Crawlability:
    "Robots rules, budgets, redirects and canonicals only matter if a crawler can see them. Crawlability writing tests that path end to end.",
  RAG:
    "Retrieval decides what the model can honestly say. RAG pieces cover chunking, ranking and grounding, and how to grade the answer against its sources.",
  "Web Performance":
    "Lab scores diagnose, field data decides. Pieces on Core Web Vitals separate the layer that is slow from the layer that merely looks slow.",
  "AI Search":
    "Answer engines cite selectively and summarise confidently. AI Search pieces track what gets cited, what gets mentioned, and what neither proves.",
  Method:
    "Research and analysis choices: definitions, assumptions, comparators, and the limits of a result.",
  Marketing:
    "Activity is easy to count and hard to value. Marketing pieces ask whether a campaign changed a decision, a price, or only a dashboard.",
  Retail:
    "Shelf space is a budget. Retail pieces work through assortment, inventory and pricing, with the unit economics stated per decision.",
  Operations:
    "Work slows down at handoffs. Operations pieces look at capacity, coordination and the real cost of keeping a process moving.",
  AI:
    "What AI systems can and cannot do, and where a human decision still belongs.",
  Finance:
    "A headline profit is a claim, not a verdict. Finance pieces reconcile statements to cash, ratios and risk, with dates and definitions visible.",
  "Structured Data":
    "Schema only helps when it parses. Structured data pieces check JSON-LD against what search and answer systems can actually use.",
  Measurement:
    "Most metric arguments are denominator arguments. Measurement pieces fix the population, the period and the attribution rule before the number.",
  Business:
    "A business model is a set of assumptions with money attached. Business pieces stress-test those assumptions against the economics they claim.",
  Strategy:
    "Operational gains fade. Strategy pieces separate a defensible position from a local improvement, and name the alternative refused.",
  Technology:
    "Under every page sits hardware, protocols and software doing quiet work. Technology pieces explain that layer without the hype.",
  Engineering:
    "Systems have to keep operating after launch day. Engineering pieces cover design choices, reliability and their trade-offs in practice.",
  Industry:
    "Every sector hides its margin somewhere different. Industry pieces find where the economics of a sector actually bite.",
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
    "What gets shown first gets bought first. Merchandising pieces examine catalogue order, defaults and why a display choice is a sales choice.",
  Content:
    "Writing that answers a real question, keeps its evidence attached, and survives being cut into a snippet.",
  SEO:
    "Discoverability as a technical and editorial problem, measured from the request path up.",
  Data:
    "Datasets, their provenance, and what a figure can support once its source is named.",
  Explanation:
    "Making a mechanism legible without hiding the uncertainty behind it.",
  WordPress:
    "Themes and plugins are operational choices with costs. WordPress pieces cover running the site, from permalinks to the response it returns.",
  "E-commerce":
    "Catalogue, checkout and fulfilment each remove or add friction. E-commerce pieces follow that money path from listing to delivery.",
  Management:
    "Deciding through other people: hiring, feedback, and the systems that outlast one manager.",
  Verified:
    "Some claims survive checking. Verified pieces show what was checked, against which source, and the part the check could not cover.",
  "Inventory Management":
    "Stock is service bought with cash. Inventory pieces cover how much to hold, where to hold it, and what a reorder rule can actually decide.",
  "Sell-in":
    "A shipment proves a retailer ordered, not that customers bought. Sell-in pieces draw that line, and what sell-out data adds to it.",
  "Data Analytics":
    "A dataset becomes useful only when its limits travel with it. Data analytics pieces carry definitions, baselines and caveats to the decision.",
  Quality:
    "A passing check proves consistency, not correctness. Quality pieces cover data quality, code review and earnings quality, and what each check misses.",
  Software:
    "Every build-or-buy choice commits money and attention for years. Software pieces cover licences, technical debt and AI-assisted development.",
  SRE:
    "Reliability is a budget you spend deliberately. SRE pieces cover service-level objectives, error budgets, observability and postmortems.",
  Communication:
    "A briefing succeeds when the decision is recorded, not when the room nods. Communication pieces cover memos, updates and crisis templates.",
  Influencers:
    "Reach you cannot verify is a vanity metric. Influencers pieces cover provable personal branding, newsletters, community and distribution.",
};

/**
 * Editorial titles for category pages. A category without an entry gets a
 * plain but specific fallback, never the bare "<name> articles".
 */
export const categoryTitles: Record<string, string> = {
  Evaluation: "Before you act, evaluate the result",
  "Data Engineering": "Data engineering that survives a rerun",
  "Machine Learning": "Machine learning, from offline score to production",
  "Technical SEO": "Technical SEO, verified from the request up",
  Career: "Career moves as an evidence problem",
  Crawlability: "Crawlability: what crawlers can actually see",
  "Web Performance": "Web performance and the vitals that decide",
  RAG: "RAG with receipts: retrieval you can audit",
  "AI Search": "How AI search chooses what to cite",
  "Structured Data": "Structured data a parser can actually read",
  WordPress: "Running WordPress without the folklore",
  Retail: "Retail, decided shelf by shelf",
  Operations: "The coordination cost hiding in operations",
  Strategy: "Strategy is the trade-off you can defend",
  Industry: "Where an industry actually makes its margin",
  Technology: "The technology underneath the web",
  Marketing: "Marketing that changes a decision, not a dashboard",
  Measurement: "Measurement starts with the denominator",
  Business: "Business models, tested against their assumptions",
  "Inventory Management": "Inventory: how much stock, and why there",
  "Sell-in": "Sell-in proves shipments, sell-out proves demand",
  Verified: "Verified, with the limits of the check attached",
  Engineering: "Engineering for systems that must keep running",
  Merchandising: "Merchandising: what gets found first sells first",
  "Data Analytics": "Data analytics, from dataset to decision",
  "E-commerce": "E-commerce beyond the checkout button",
  Finance: "Finance, reconciled to cash before conclusions",
  Quality: "Quality checks that decide what you can trust",
  Software: "Software: build it, buy it, or license it",
  SRE: "SRE: budgeting for failure on purpose",
  Communication: "Communication that leaves a decision behind",
  Influencers: "An audience you can prove, not a follower count",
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
