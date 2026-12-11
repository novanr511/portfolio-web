# Per-Article Competitor Research: Articles and Data Stories

Date: 2026-12-11
Scope: articles under /articles and data stories under /data-analytics/data-story, compared per article against the pages that dominate each article's keyword. No brand-level or domain-level competitor audit.

## Method and evidence limits

- Demand and current ranking come from the owner's Search Console export, last 3 months to 2026-12-10 ("Pages.csv", average position per page). The export is capped at the top 1,000 pages, so absence from it does not prove zero impressions.
- Our side was measured from the MDX sources in this repository: title, meta description length, word count, headings, tables and code presence, internal links in and out, and updated date.
- Competitor side: the built-in web search tool failed with HTTP 402, and Google/Bing result pages could not be scraped reliably from this environment (JavaScript-required pages, locale distortion, rate limits). Competitors below are therefore the canonical pages that dominate these keywords, fetched directly on 2026-12-11 and quoted with their real headings and word counts. Live SERP positions for those pages were not re-verified, so the report compares content coverage, not today's ranking order.
- Two competitor fetches were blocked and are marked as such: Wikipedia "Recommender system" (Wikimedia HTTP 429) and the NetSuite sell-through article (HTTP 403). No competitor headings were invented for those two.

## Sample: indexed, with impressions, not ranking

From the export: 680 article pages have impressions, and 479 of them sit at average position 8 or below. Data stories barely register in the capped export (2 pages, 5 impressions combined, with the cap caveat above).

| Article | Impressions | Avg. position | Clicks | Words |
| --- | ---: | ---: | ---: | ---: |
| ab-testing-making-decisions-with-experiments | 356 | 67.3 | 0 | 1,913 |
| certificate-transparency-what-the-public-logs-prove | 264 | 37.4 | 0 | 2,187 |
| recommender-systems-collaborative-filtering-content-based-and-hybrid-approaches | 232 | 14.5 | 1 | 2,116 |
| microservices-architecture-service-mesh-event-driven-and-saga-pattern | 170 | 11.1 | 0 | 2,175 |
| the-difference-between-sell-in-and-sell-out-in-retail | 168 | 48.1 | 2 | 1,227 |
| comparable-companies-examples | 160 | 22.8 | 0 | 2,070 |
| conformal-prediction-and-prediction-intervals | 154 | 15.8 | 0 | 2,179 |
| http-priority-header-what-priority-signals-actually-do | 151 | 10.9 | 1 | 1,987 |

The four at positions 10.9 to 15.8 are quick-win candidates. The four at positions 22.8 to 67.3 have an intent or coverage problem, not just a polish problem.

## Cross-cutting findings

1. **Titles bury the keyword.** Top-ranking pages lead with the exact query term ("What Is A/B Testing? A Complete Guide", "Comparable Company Analysis - Complete Guide", "Priority header - HTTP | MDN", Fowler's plain "Microservices"). Our titles are contrarian questions ("How Do You Read a Prediction Interval Without Overclaiming?") where the money keyword appears late or not at all in the title. We still earn impressions because the topic matches, but position 11 to 67 is what intent mismatch looks like.
2. **Headings do not enumerate subtypes or steps.** Competitors use headings that list the territory: "Characteristics of a Microservice Architecture", "1. Find the right comparable companies ... 5. Use the multiples", "Syntax / Directives / Examples / Browser compatibility". Our headings are generic questions ("What does each recommender family actually learn?") that never name collaborative filtering, content-based and hybrid in the heading text. Search engines and answer engines extract less from us.
3. **No page assets.** Of the 8 sampled articles, only certificate transparency contains code. None offers a downloadable template, calculator, or worked numeric example with real sourced figures. CFI ranks its comps guide partly on a free template download; CXL ranks its A/B guide with step-by-step sections, statistics primers, tools lists and video. Depth of prose (ours is 1,900 to 2,200 words) is not the gap; assets are.
4. **Internal linking is sparse in both directions.** Inbound links to the sampled articles: certificate transparency 0 (orphan), conformal prediction 1, microservices 3, sell-in 4, comparable companies 4, HTTP priority 5, recommender systems 7, A/B testing 28. Outbound links from each article: only 1 to 4. The A/B article proves links alone do not fix intent mismatch (28 inbound, position 67), but the orphan and near-orphan cases are leaving ranking signals on the table.
5. **Meta descriptions over 160 characters on 4 of 8.** Conformal prediction 173, sell-in 170, microservices 167, HTTP priority 161. At positions 11 to 16 those descriptions are truncated in results, which suppresses clicks exactly where a click-rate lift could move the page up.
6. **Freshness is not the problem.** Six of eight were updated 2026-12-10. Only A/B testing (2026-11-22) and sell-in (no updated field) lag.

## Per-article findings

### 1. A/B testing: ab-testing-making-decisions-with-experiments (356 imp, position 67.3, 0 clicks)

Ours: "What Has to Be Fixed Before You Run an A/B Test?", 1,913 words, headings about variance, pre-fixing, sizing without measured data, and a BTC study case. Updated 2026-11-22.

Competitors fetched: Wikipedia "A/B testing" (4,676 words: definition, common test statistics, segmentation, trade-offs, history, applications) and CXL "Complete Guide" (8,741 words: TL;DR, definition, multivariate vs bandits, step-by-step setup, hypothesis prioritisation, duration, sample size, p-values, one- vs two-tailed tests, confidence intervals, segmentation, archiving, examples, tools, video; last updated 2026-12-10).

Gaps: no definition heading, no statistics primer (p-value, confidence interval, power), no step-by-step process headings, no tools list, no sample-size worked calculation with concrete inputs. Our angle (pre-commit the decision before seeing data) is genuinely differentiated, but it answers a question one step after the query the page earns impressions for.

Improvements: add a definitional lead that matches the broad query, a statistics section with formulas, and a worked sample-size table with clearly labelled inputs (site standard allows labelled assumptions; CXL uses invented examples openly, we can do better with sourced ones). Keep the pre-commitment angle as the differentiator in the second half. Add a tools-and-resources list. Refresh the updated date.

Extra value: a small sample-size calculator or table (baseline rate x minimum detectable effect x power) built from stated inputs.

New insight angle: "pre-registration for product experiments" (metric, stopping rule and decision threshold written down before launch), citing the trustworthy-experiments literature our BTC case already touches.

Priority: high impressions, but position 67 means this is an intent rewrite, not a polish. Medium effort.

### 2. Certificate Transparency: certificate-transparency-what-the-public-logs-prove (264 imp, position 37.4, 0 clicks)

Ours: "What Can Certificate Transparency Logs Actually Prove?", 2,187 words, the only sampled article with code, updated 2026-12-10, **zero inbound internal links**.

Competitor fetched: Wikipedia "Certificate Transparency" (3,895 words: technical overview, logging procedure, mandatory CT, log sharding, monitors and auditors, log programmes, root stores, Static CT API, signature algorithms, inspection tools). The transparency.dev "how it works" URL returned 404 (page moved).

Gaps: our headings skip the ecosystem taxonomy competitors enumerate (log programmes, root stores, monitors/auditors). Our practical strengths (searching the logs for your own domain, what an SCT proves, browser enforcement beyond the RFC) are buried under question headings. The orphan status (0 inbound) is the single cheapest fix in this whole report.

Improvements: add a taxonomy table of major logs from public root-store/programme sources, a browser enforcement timeline, and link from the Technical SEO and Crawlability cluster articles (HTTP status codes, 404 handling, crawl reliability) into this page, plus 2 to 3 outbound links from this page into that cluster.

Extra value: a worked crt.sh / log-search example for a real domain with the exact query and what each field proves, dated.

New insight angle: "public record, private blind spots": what CT proves (a certificate existed publicly) versus what it cannot prove (the key was not misused, the site is safe). That framing is ours already; the table and links would let search engines see it.

Priority: high. Cheap internal-linking fix plus one sourced table.

### 3. Recommender systems: recommender-systems-... (232 imp, position 14.5, 1 click)

Ours: "Which Signal Does Each Recommender Family Trust?", 2,116 words, 7 inbound links. Headings are generic ("What does each recommender family actually learn?") and never contain the words collaborative filtering, content-based, or hybrid, which are the query terms in the slug and the impressions.

Competitor fetch blocked: Wikipedia returned HTTP 429 to automated fetching; no competitor headings are claimed here.

Gaps within our own page: the three families the searcher is comparing are not named in any heading, there is no side-by-side comparison table keyed by family, and there is no worked numeric example (a tiny user-item matrix with a computed similarity would carry the collaborative filtering section).

Improvements: add explicit family headings (collaborative filtering, content-based, hybrid, and where rankings differ from recommendations), a comparison table (signal trusted, data required, cold-start weakness, typical failure), and one small computed example with labelled toy data. Keep the existing title hook; it is the differentiator.

Extra value: a 30-line matrix-factorisation or cosine-similarity snippet the reader can run, with the output shown.

New insight angle: evaluation design changes with the family (offline metrics mislead differently per family); our headings already gesture at this, it needs the family names attached.

Priority: quick win. Position 14.5 with 232 impressions; heading alignment alone plausibly reaches page one.

### 4. Microservices: microservices-architecture-... (170 imp, position 11.1, 0 clicks)

Ours: "What Problems Do a Service Mesh, Events, and Sagas Actually Solve?", 2,175 words, meta description 167 characters (truncated in results), 3 inbound links.

Competitors fetched: Fowler "Microservices" (7,906 words: characteristics, componentization via services, organised around business capabilities, products not projects, smart endpoints and dumb pipes, microservices vs SOA, decentralised governance and data management, design for failure, circuit breaker, synchronous calls considered harmful, trade-offs) and AWS "What are Microservices?" (2,352 words: monolith vs microservices, characteristics, benefits).

Gaps: no heading defines microservices or contrasts monolith, which is the entry intent both competitors serve first. Our distinctive headings (shared database question, saga safety) are strong but appear before the foundation exists. No diagram-like call-chain representation; reasoning is prose only.

Improvements: add a short definition-plus-monolith-contrast opening, a characteristics list, and a decision table for mesh vs events vs sagas keyed by the failure each one removes. Shorten the meta description to under 160 characters. Add inbound links from the observability and message-queue articles (they already reference this page once; strengthen with descriptive anchor text).

Extra value: a worked saga example as a state table (steps, compensations, failure point), which no fetched competitor presents in tabular form.

New insight angle: "independent deployment is the product; the mesh, events and sagas are its costs" is our framing and is sharper than Fowler's catalogue. Keep it, after the definitional on-ramp.

Priority: quick win. Position 11.1.

### 5. Conformal prediction: conformal-prediction-and-prediction-intervals (154 imp, position 15.8, 0 clicks; the bare query "conformal prediction" itself shows 74 impressions at position 11.7 in Queries.csv)

Ours: "How Do You Read a Prediction Interval Without Overclaiming?", 2,179 words, meta description 173 characters, exactly 1 inbound link (from a project page), no code.

Competitor fetched: Wikipedia "Conformal prediction" (3,315 words: history, theory, classification algorithms, regression algorithms, applications, learning models, uncertainty and concept drift, books).

Gaps: the exact keyword does not appear in our title. There is no code (a split-conformal example is roughly 20 lines in scikit-learn), no worked quantile calculation, and no classification/regression application headings. Our contents on coverage guarantees, conditional coverage limits, and the quantile-baseline case are deeper than Wikipedia's; search engines currently cannot see the keyword match.

Improvements: retitle to lead with the keyword while keeping the hook (for example "Conformal Prediction: Intervals That Promise Coverage, and What They Don't"), shorten the meta description, add the classification/regression application headings, and add inbound links from the uncertainty and forecasting clusters.

Extra value: a runnable split-conformal snippet plus a small table computing the conformal quantile from labelled nonconformity scores, showing coverage on held-out data.

New insight angle: "the guarantee is marginal, not conditional" as the headline caveat, with our quantile-model case as evidence. Competitors state coverage; we can show where it breaks.

Priority: quick win. Position 11.7 on the exact query.

### 6. HTTP Priority header: http-priority-header-... (151 imp, position 10.9, 1 click)

Ours: "Do HTTP Priority Signals Actually Make Pages Faster?", 1,987 words, meta description 161 characters, no header syntax example, no table.

Competitors fetched: RFC 9218 (7,920 words: urgency and incremental parameters, the Priority header field syntax, PRIORITY_UPDATE, client and server scheduling, fairness) and MDN "Priority header" (2,065 words: syntax, directives, examples for urgency and incremental, specifications, browser compatibility table).

Gaps: we argue about evidence ("a client cannot force a server to send one response first") without ever showing the header syntax we are arguing about. MDN's examples section and compatibility table are the parts a searcher landing from "HTTP Priority header" expects in the first screenful.

Improvements: add a syntax table (u and i values with meanings), one curl or response-header example, and a short support-status note sourced from MDN/RFC dates. Trim the meta description under 160 characters.

Extra value: a before/after resource-ordering example (hero image vs font) tied to our own site's existing priority hints, which an article section already discusses.

New insight angle: ours is already the differentiator (priority is advisory, evidence standards for claiming a win). It needs the reference material around it so the argument is checkable.

Priority: quick win. Position 10.9, smallest gap to page one.

### 7. Sell-in vs sell-out: the-difference-between-sell-in-and-sell-out-in-retail (168 imp, position 48.1, 2 clicks)

Ours: exact-match title, but only 1,227 words (shortest in the sample), no comparison table, no updated date, formula for sell-through rate absent from headings.

Competitor fetch blocked: the NetSuite sell-through article returned HTTP 403; guessed explainer URLs returned 404. No competitor structure is claimed here beyond the blocked-fetch fact.

Gaps within our own page: definitional query, encyclopedic expectation (side-by-side table, formula, worked numbers), thin delivery. Seasonality and forward buying coverage is a genuine strength competitors underplay.

Improvements: bring the page to the site's normal depth, add the sell-in vs sell-out comparison table (who reports it, when, what it measures, what it hides), state the sell-through formula with one labelled numeric example, add an updated date, and link to the retail inventory portfolio case as the worked companion piece.

Extra value: a channel-inventory worked example linking sell-in spike, forward buying, and sell-out lag in one small table with dated assumptions.

New insight angle: "the gap between sell-in and sell-out is channel inventory, and channel inventory is a loan the retailer can call in" (forward buying as borrowed demand). Our seasonality section supports this; promote it to the framing.

Priority: medium. Position 48 is far, but this is the only sampled page already earning clicks, and it now has a portfolio case to interlink with.

### 8. Comparable companies: comparable-companies-examples (160 imp, position 22.8, 0 clicks)

Ours: "What Does a Comparable Companies Example Actually Show?", 2,070 words, cautionary headings, no step headings, no template, no real-company multiples table.

Competitors fetched: CFI "Comparable Company Analysis - Complete Guide" (2,229 words: definition, five numbered steps from finding peers to deriving value, comps table formatting, interpreting results, a free downloadable template, applications) and Investopedia "Understanding Comps" (1,414 words, but about retail same-store sales, a different intent sharing the word "comps").

Gaps: searchers arriving for "examples" expect a worked table and a process. Ours explains why multiples mislead before showing one being built. CFI's downloadable template is a ranking asset we currently match with nothing, although this site already generates Excel workbooks for portfolio cases.

Improvements: restructure headings into the five steps, add one real comps table built from public filings with figures dated and defined (site sourcing standard), and publish a downloadable template workbook as the page asset.

Extra value: the template itself, plus a short "peer set selection audit" checklist (our date and definition discipline as the quality layer CFI does not provide).

New insight angle: "a multiple is a date-stamped claim about other firms' prices"; our existing sections on figure dates and adjustment effects become the trust layer over a conventional worked example.

Priority: medium-high. Position 22.8, and the template asset is reusable for link earning.

## Data stories: a distribution problem, not (yet) a content verdict

Evidence: the hub at /data-analytics/data-story/stories is live (HTTP 200), links to 100 stories, and carries a canonical. Every story is in the live sitemap. A sampled story page returns 200. In the Search Console export only 2 story pages appear (3 and 2 impressions), but the export caps at 1,000 pages, so sub-threshold story impressions are simply not shown; treat "near-zero" as "below the exported top 1,000", not as a precise count.

The measured gap is internal linking: **zero** articles and **zero** data notes link to any data-story page. Stories are reachable only through the stories hub and category pages. The data notes already contain the same underlying series (life expectancy, energy, GDP per capita), so reciprocal links from notes and from the new category pages on data topics would give stories a crawl and authority path they currently lack.

Competitor context for these queries (life expectancy by country, renewable share, GDP per capita growth) is dominated by Our World in Data and World Bank country pages with interactive charts and downloadable data. Our stories differentiate on narrative plus peer comparison and stated limits, but discovery has to come first: internal links from notes, articles and category pages, then a Search Console deep-dive on the uncapped export if the owner wants exact story impressions.

## Recommended sequence

1. **Quick-win batch (positions 10.9 to 15.8):** HTTP Priority, microservices, recommender systems, conformal prediction. For each: keyword-led title adjustment, headings that name subtypes and steps, meta description trimmed to 160 characters or fewer, 2 to 4 new inbound internal links with descriptive anchors. Small edits, no rewrites.
2. **Asset batch:** conformal prediction code example and quantile table; HTTP Priority syntax table and header example; comparable companies template workbook and real-filings comps table; certificate transparency log taxonomy table.
3. **Intent-repair batch (positions 22.8 to 67.3):** A/B testing (definition and statistics on-ramp around the existing pre-commitment core), sell-in vs sell-out (depth, table, formula, updated date, link to the retail case), comparable companies (step structure). Certificate transparency belongs in batch 1 for linking and batch 2 for the table.
4. **Stories distribution:** reciprocal links from data notes and articles into stories, starting with the highest-impression note families.

Expected effect, stated carefully: these changes remove measured mismatches (keyword absence in titles and headings, truncated descriptions, orphan pages, missing assets). They do not guarantee rank 1; positions 11 to 16 moving to page one is the realistic near-term outcome, with the intent-repair pages competing on depth afterwards.

## Addendum 2026-12-11: browser-rendered SERP and page evidence

Method update: after the fetch-based pass above, the same 8 keywords were checked in the in-app Chromium browser on live Google (hl=en, gl=US), and each of our pages plus one top competitor page was opened and measured as rendered (title, headings, word count, images, tables, code blocks, internal links including site chrome, JSON-LD schema types, published and modified dates).

### What the live SERP actually looks like

- Every one of the 7 additional keywords shows an AI Overview; 6 of 7 also show People Also Ask. Definitional first paragraphs and question headings feed both features, which matters more than it did when this report's fetch pass ran.
- "A/B testing": Wikipedia, Salesforce "What is A/B Testing?", Reddit, Coursera (20 Mar 2026), Oracle, Kameleoon "Complete Guide with Examples", GrowthBook (1 Apr 2026). Ours absent from page one.
- "certificate transparency": Reddit r/sysadmin, DSecured glossary, TigerTrust glossary (28 Oct 2026), Medium enumeration post, expiring.at three times (querying CT logs for attack surface, 2 Dec 2026; SSL monitoring guide; phishing and shadow IT detection), InfoQ via daily.dev, YouTube webinar. Wikipedia does not appear in the extracted top results. Ours absent.
- "recommender systems collaborative filtering content-based hybrid": academic PDFs (IJSRED, Springer, IEEE), University of Pittsburgh hybrid summary, Quora twice, Medium twice, one YouTube implementation guide. No encyclopedia or guide page dominates; the long-tail query is academic in intent. Ours absent.
- "microservices architecture": Google Cloud number 1, microservices.io, Wikipedia, AWS, Azure Architecture Center (10 Jul 2025), Medium, GeeksforGeeks (16 Nov 2026), Atlassian twice. Ours absent.
- "HTTP Priority header": RFC 9218 mirror (greenbytes), Requestly header reference, CanIWebView compatibility data, GitHub issues, then **our article at visible position 6** with a Google-rewritten title, "The HTTP Priority Header: What Priority Signals Actually Do" (dated 14 Nov 2026 in the snippet), then MDN. Google rewrote our title because our real title ("Do HTTP Priority Signals Actually Make Pages Faster?") does not match the query structure. No People Also Ask box on this SERP.
- "sell-in vs sell-out": results are dominated by Spanish and Portuguese pages (Involves Club, OnTradeMax dated 4 Oct 2026, LinkedIn, Scribd) plus Racklify's encyclopedia entry (14 Oct 2026) whose snippet frames it as "use sell-in to manage supply and revenue, and sell-through to validate consumer demand". English-language competition is thin. Ours absent, and see the redirect bug below.
- "comparable companies analysis": Scribd PDFs occupy the top two slots, then DataStudios (19 Aug 2025), Divestopedia definition, Noble Desktop tutorial with video. A video feature is present. Ours absent from page one.
- "conformal prediction" (checked first, same session): Wikipedia 1, Berkeley Tibshirani lecture PDF 2, Angelopoulos and Bates arXiv paper (5,028 citations) 3, Nixtla tutorial 4, Nature topic page 5, Reddit, YouTube tutorial, Zuse School blog (30 Jan 2025). Ours absent from page one in the US rendering, versus a 3-month average position of 11.7 in Search Console, which mixes countries (Indonesia averages position 10 site-wide in the export).

### Rendered page comparison (our page vs top competitor)

| Pair | Ours: words / images / tables | Competitor: words / images / tables |
| --- | --- | --- |
| Conformal prediction vs Wikipedia | 2,250 / 0 / 2 | 2,621 / 6 / 1 |
| HTTP Priority vs MDN | 2,123 / 0 / 0 | 990 rendered text words but 355 code elements / 0 / 2 |
| Microservices vs Fowler | 2,264 / 0 / 1 | 7,037 / 14 / 0 |
| Recommender vs Wikipedia | 2,204 / 0 / 1 | 11,919 / 9 / 3 |
| A/B testing vs CXL | 2,010 / 0 / 1 | 7,860 / 31 / 1 |
| Certificate Transparency vs Wikipedia | 2,289 / 0 / 1 | 2,993 / 7 / 4 |
| Comparable companies vs CFI | 2,098 / 0 / 2 | 1,202 rendered text words / 26 / 0 |
| Sell-in vs Racklify | see bug below | guessed URL returned the site 404 page; SERP snippet captured instead |

Three rendered patterns matter beyond the numbers:

1. **Zero images on all 8 of our rendered articles.** This site supports an article image field, and none of the sampled articles uses one. Competitors carry 6 to 31 images (diagrams, screenshots, template previews). This is the cheapest systemic asset gap to close, starting with one diagram per quick-win article.
2. **Opening structure.** Our pages open with the contents list, then "In short", then a first content sentence that is often confessional ("No A/B test or conversion result here...", "No company is valued, no return is reported."). Every competitor opens with a definitional sentence containing the keyword ("A/B testing (also called AB testing or split testing) is a controlled experiment that compares..."). AI Overview and snippet extraction reward the competitor pattern. Our honesty-first openings are a site standard, but a one-sentence definition can be added before the disclaimer sentence without weakening it.
3. **Schema asymmetry in our favour, partly.** Our article pages emit FAQPage schema derived from the question headings; MDN, Fowler and CXL emitted none in the extraction (CXL has a visible FAQs section). Wikipedia and CFI emit Article schema. We also emit two schema blocks whose @type the extractor could not read at top level (likely nested Person/WebSite graphs), worth a validator check in a later batch. Our `<title>` suffix is the full name ("... - Rachmadwipa Novandri") while category pages use "| Novandri"; Google already rewrote one article title in results, so title length and keyword position deserve a look in the title-repair batch.

### P0 bug found by the browser pass: sell-in article URL redirects to the hub

Opening https://novandri.com/articles/the-difference-between-sell-in-and-sell-out-in-retail in the browser rendered the **/articles hub**, not the article. Verified in source: the slug is absent from src/lib/curated-slugs.ts, so next.config's permanent redirect for de-listed articles sends it to /articles. The MDX file still exists in the repository (1,227 words, dated 2026-11-16, tags Retail, Sell-in, Sell-out, Inventory, Consumer Trends). Search Console shows 168 impressions, average position 48.1 and 2 clicks for this URL, demand the site is currently throwing away. Note that "sell-in-checklist" (a different article) is curated and live; it is the difference article that is delisted.

Recommended fix, in one batch: expand the article to normal site depth, clean its tags (keep Retail and Sell-in; drop Sell-out, Inventory and Consumer Trends, or map Inventory to the live "Inventory Management" tag, because republishing as-is would create three one-article categories), add the comparison table and sell-through formula, link it to the sell-in checklist article and the retail inventory portfolio case, then add the slug back to curated-slugs.ts. Republishing unchanged would still leave a thin page and three accidental categories, so do not just flip the allowlist.

### Corrections to the fetch-based sections above

- Sell-in competitor: Racklify's encyclopedia entry is the ranking English competitor (dated 14 Oct 2026 per its snippet); the guessed URL pattern returned Racklify's generic 404 page, so its internal structure was not measured. Treat its snippet framing, not guessed headings, as the evidence.
- Recommender competitor: the browser rendered Wikipedia "Recommender system" successfully (11,919 words, sections Overview, History, Approaches, Technologies, Netflix Prize, Evaluation), so the earlier fetch block is resolved. Its Approaches section is the taxonomy our headings lack.
- HTTP Priority live position is better than the 3-month average suggests (visible position 6 in the US rendering on 2026-12-11, versus average 10.9 with 1 click in the export). The page is close; the title rewrite by Google is the signal to fix the title ourselves.
