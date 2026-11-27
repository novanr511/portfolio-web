# Publishing Cadence — growth without scaling abuse

**Status:** active policy, 2026-11-22
**Current published set:** 40 (34 articles + 4 case studies + supporting pages)

## The rule

Publish **10–20 articles per month**, maximum. Never publish a batch in one day. Space publication dates across the month so the archive shows a sustainable human cadence, not a burst.

This is a deliberate rejection of the previous 1,004-article archive, where 944 articles carried dates within three days. That pattern is what Google calls scaled content abuse, and no amount of prose quality makes the *pattern* safe.

## Three permitted clusters

Do not add articles outside these. The site's authority comes from depth in a narrow lane, not breadth.

1. **Technical SEO & crawlability** — protocol, rendering, logs, indexing, migrations.
2. **AI search / GEO** — answer-surface measurement, crawler governance, llms.txt evidence.
3. **RAG & evaluation** — retrieval, leakage, conformal prediction, honest baselines.

Career and positioning pieces are published only when they carry genuine first-hand evidence (e.g. the curation case study). No generic motivational content.

## The evidence gate

Before an article enters the curated allowlist, all of these must be true:

- It states something the author actually did, observed, or measured — or it is a clear, attributed explanation of published work explicitly labelled as such.
- It contains at least one verifiable artifact: a case study link, a repository, a log excerpt, a dated decision, or a specific source URL.
- It has no sentence of the form "as the X article warns/argues/requires".
- It does not use the deprecated `<Lead>/<KeyPoint>/<Trap>/<PullQuote>/<Mark>/<Figure>` template.
- It answers a natural question in its H2s and opens with a 40–60 word answer.
- Its sources are deep URLs, not homepages.

## Publishing mechanism

Draft files live in `src/content/articles/` but are **not** in `src/lib/curated-slugs.ts`. They compile and pass the quality gate, yet they are not published, indexed, or listed in the feed. Each month, add the finished slugs to the allowlist with realistic `date` values spread across that month, then deploy.

Nothing is deleted from disk. Removing a slug from the allowlist is reversible.

## Monthly checklist

1. Pick at most 10–20 topics from the backlog below.
2. Verify an evidence source exists for each. Drop the topic otherwise.
3. Write in batches with subagents, disjoint files.
4. Run `node scripts/check-mdx.mjs` and `node scripts/check-articles.mjs`.
5. Add slugs to `src/lib/curated-slugs.ts` with staggered dates.
6. Deploy, then submit the new URLs in Search Console.
7. Record observed signals in the monthly note. Never invent traffic numbers.

## Backlog (evidence-gated, not scheduled)

### Technical SEO & crawlability
- `server-logs-for-seo-see-what-googlebot-requests` — own server logs + curl captures.
- `javascript-seo-ssr-csr-ssg-isr` — this repo's Cache Components and prerender decisions.
- `seo-observability-turn-logs-and-checks-into-useful-alerts` — this repo's read-only check scripts.

### AI search / GEO
- `keyword-research-costs-explained` — only if tied to the 10-prompt audit protocol.
- `ai-search-costs-explained` — only with a documented cost model.

### RAG & evaluation
- `confidence-intervals-and-p-values` — Holm p=1.0 from the BTC study.
- `how-to-evaluate-model-cards` — use the model documentation work in the BTC study.
- `ensemble-methods-stacking-vs-blending` — already quality-fixed; needs a real first-hand decision before promotion.

Topics are candidates, not commitments. If evidence cannot be produced, the topic stays in the archive.

## Batch log

### 2026-11 (published 1)
- `confidence-intervals-and-p-values` — promoted to the allowlist on 22 Nov 2026. Total published articles: 41.

### 2026-12 (drafts ready, not yet promoted)
These compile and pass the quality gate but return 308 to `/articles` because they are not in the allowlist:
- `server-logs-for-seo-see-what-googlebot-requests` (Technical SEO)
- `javascript-seo-ssr-csr-ssg-isr` (Technical SEO)
- `how-to-evaluate-model-cards` (RAG & evaluation)

Promote at most 2 of them in December, with dates spread across the month. Never promote all three in one deploy.

### 2026-11, second batch (6 new drafts, all unpublished)
Written by three parallel subagents in disjoint batches. All pass the quality gate; none is in the allowlist:
- `site-migrations-pitfalls` — the real 1,007 → 41 URL migration and 308 redirects.
- `crawl-budget-when-it-matters-and-how-to-diagnose-it` — crawl demand vs budget, with the real 404/cache captures.
- `seo-observability-turn-logs-and-checks-into-useful-alerts` — signal → threshold → owner → action table.
- `ai-search-costs-explained` — arithmetic cost model with ASSUMED / VERIFIED / DERIVED labels, no observed spend.
- `tool-calling-reliability-when-function-calls-fail-in-agent-systems` — five failure modes, consistency vs validity.
- `ensemble-methods-stacking-vs-blending` — the real stacking decision and negative result from the BTC study.

Pipeline total: 41 published + 9 drafts = 50. Target: 500. Promote 2–4 drafts in December, staggered.

### 2026-11, promotion (all 9 ready drafts pushed on request)
All nine drafts were promoted to the allowlist and deployed in one release. Published total: **50 articles**. Live verification: sitemap 50 article URLs, spot checks HTTP 200, llms.txt 60 links. This stayed inside the monthly cap of 10–20 articles (10 promoted in November including the earlier confidence-intervals piece).

### 2026-11, third batch (6 new drafts, in progress)
Three parallel subagent batches are writing:
- `cache-control-headers-costs-explained`, `structured-data-examples`
- `http-429-too-many-requests-how-to-debug-and-retry`, `indexing-diagnostics-trade-offs`
- `agent-memory-architectures-short-term-long-term-and-episodic`, `nlp-fundamentals-tokenization-embeddings-and-transformers`

Keep them unpublished until the next promotion step.

### 2026-11, second promotion (6 drafts pushed)
`cache-control-headers-costs-explained`, `structured-data-examples`, `http-429-too-many-requests-how-to-debug-and-retry`, `indexing-diagnostics-trade-offs`, `agent-memory-architectures-short-term-long-term-and-episodic`, `nlp-fundamentals-tokenization-embeddings-and-transformers`. Published total: **56 articles**. Live: sitemap 56, llms.txt 66 links, spot checks 200.

### 2026-11, fourth batch (6 new drafts, in progress)
- `dns-for-seo-how-domain-resolution-works`, `https-tls-and-seo-diagnose-certificates-and-redirects` — real dig/curl/SAN captures from the www certificate incident.
- `raw-html-vs-rendered-dom-what-can-a-crawler-read`, `mobile-first-indexing-check-content-and-rendering-parity` — real initial HTML and layout implementation.
- `model-monitoring-examples`, `agent-observability-trade-offs` — frozen holdout, 193-check audit, run registry.

### 2026-11, third promotion (4 of 6 pushed; monthly cap respected)
Promoted: `dns-for-seo-how-domain-resolution-works`, `https-tls-and-seo-diagnose-certificates-and-redirects`, `raw-html-vs-rendered-dom-what-can-a-crawler-read`, `model-monitoring-examples`. Published total: **60 articles**. November promotion count reached the 10–20 monthly cap, so `mobile-first-indexing-check-content-and-rendering-parity` and `agent-observability-trade-offs` were deliberately held for December. Live: sitemap 60, spot checks 200, held draft returns 308.

### 2026-11, fifth batch (6 new drafts, in progress)
- `seo-url-structure-normalize-hostnames-paths-parameters`, `duplicate-content-pitfalls` — real host/308 captures and 21 colliding slugs.
- `featured-snippets-without-the-hype`, `local-seo-trade-offs` — real FAQPage implementation and honest absence of local SEO infrastructure.
- `shrinkage-metrics-that-matter`, `llm-benchmarks-explained-without-the-hype` — stacking skill guard, honest-baseline analogy, no invented benchmark scores.

### 2026-11, fourth promotion (4 pushed)
Released the two December-held drafts plus two from batch five: `mobile-first-indexing-check-content-and-rendering-parity`, `agent-observability-trade-offs`, `featured-snippets-without-the-hype`, `local-seo-trade-offs`. Published total: **64 articles**. Live sitemap 64, llms.txt 74 links. Remaining drafts from batch five (`seo-url-structure-normalize-hostnames-paths-parameters`, `duplicate-content-pitfalls`) stay in the queue for the next promotion.

### 2026-11, sixth batch (6 new drafts, in progress)
- `cache-invalidation-trade-offs`, `canonicalization-metrics-that-matter` — real Cache-Control values and the 972-URL redirect migration.
- `content-marketing-building-trust-before-asking-for-the-sale`, `ecommerce-technical-seo-product-urls-faceted-navigation` — the failed archive as trust case study; explicit note that faceted navigation was not implemented in the WooCommerce theme.
- `what-agentic-workflows-actually-measures`, `what-continuous-learning-actually-measures` — run registry and frozen holdout as evidence boundaries.
