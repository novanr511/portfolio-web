# Subagent Article Batch Workflow

**Status:** active standard, 2026-11-29
**Batch size:** 10 articles
**Scope:** local drafting and QA only. Publishing requires a separate explicit request.

## Purpose

Creation and verification must be separate roles. A writer subagent that grades its own draft will pass its own mistakes. This workflow gives every article two independent passes before an owner reads it, and keeps the orchestrator as the only role that touches routes, catalogue files, or state.

## Roles

| Role | May do | Must not do |
| --- | --- | --- |
| Orchestrator | Define the batch, assign slugs, run writer and QA agents, collect verdicts, keep the manifest | Write article prose or silently promote a failed draft |
| Writer subagent | Write one assigned article from an assigned source and the standard template | Touch another slug, routes, sitemap, allowlist, publish queue, or configs |
| QA subagent | Read one assigned article, verify numbers and prose, issue PASS or FAIL with exact findings | Edit files, commit, push, or use paid external tools without approval |

## Source standard

Every article follows `docs/data-story-template.md`. The key rules are repeated here because they are the QA contract:

- The whole article is in English.
- Every number is `REPORTED` from a named primary source or `DERIVED` from a calculation we performed.
- No placeholder, invented figure, dummy value, or convenient rounding.
- No copied chart image, XLS file, or full table from another publisher.
- No paywall bypass and no claim that the author collected data they did not collect.
- Byline uses `site.author.name` and the existing portrait at `/novandri-portrait.jpg`.
- One article answers one question.

## Batch input

The orchestrator prepares a manifest before any agent runs. Each entry needs:

- `slug`: stable lowercase kebab case.
- `question`: the single question the article answers.
- `source_kind`: primary document, official API, company filing, or named dataset.
- `source_urls`: deep URLs, never homepages.
- `period`: exact reporting period.
- `owner`: the person who approved the source.

If a batch entry lacks a reachable primary source, it is dropped before drafting. It is never filled with estimated numbers.

## Execution order

1. Orchestrator writes the manifest and assigns one slug to each writer subagent.
2. Writer subagents run in parallel, one article each. Use `agent()` in Code Mode with disjoint file ownership.
3. Each writer produces one local `.mdx` file under the agreed content path and returns a short handoff: slug, source URLs, reported figures, derived figures, and unresolved gaps.
4. Orchestrator assigns one QA subagent per article. QA agents run in parallel and read only.
5. Each QA agent returns PASS or FAIL with severity-ranked findings and exact file:line references.
6. Writer subagents may repair their own article after a FAIL and return it to QA once. A second FAIL removes the article from the batch.
7. Orchestrator records verdicts in the manifest and reports the batch summary to the owner.
8. Only after explicit owner approval may the orchestrator add a route, update `sitemap.ts` or `llms.txt`, or prepare a publish request.

## QA checklist, mandatory for every article

### Language and tone
- All visible text in English, including headings, table cells, caveats, sources, and alt text.
- No em dashes in prose.
- No rhetorical questions, hype words, or first-person experience the author does not have.
- Answer first, table second, limited interpretation third, gaps last.

### Data
- Every `REPORTED` value is fetched again from the named source with a proper User-Agent.
- Period start and end dates match the source.
- Every `DERIVED` value is recomputed independently. Rounding method is stated and applied consistently.
- No comparison across different metrics, definitions, platforms, or periods without an explicit warning.
- Limitation section names anything not verified, behind a login, translated, or outside scope.

### Structure
- Frontmatter valid, description at most 180 characters, author matches `site.author.name`, `retrieved_at` present.
- Source URL is deep and returns HTTP 200.
- Byline uses the existing portrait with correct alt text.
- Table cells carry value, unit, period, status, and source.
- No raw unbroken URLs in visible prose or table cells.
- Mobile width check at 390 px shows no page-level horizontal overflow.

### Competitive check
- QA attempts to open the live Google result for the article question.
- If the SERP is inaccessible, QA says so and does not invent a ranking.
- QA compares source transparency, method visibility, reported versus derived labelling, dates, caveats, table readability, mobile layout, author identity, and paywall status.
- QA names the single change that would most increase advantage over the strongest accessible competing page.

## Manifest output

The orchestrator keeps one manifest per batch with this shape:

```json
{
  "batch": "2026-11-29-01",
  "articles": [
    {
      "slug": "example-data-note",
      "question": "What single question does this answer?",
      "source_urls": ["https://example.org/deep/source"],
      "writer_verdict": "DRAFTED",
      "qa_verdict": "PASS",
      "findings": []
    }
  ]
}
```

## SEO and GEO gate

Every article in the batch must pass these checks before it is shown to the owner:

- Search result: title, description, slug, canonical URL, one H1, ordered H2 sections, internal links, sitemap, llms.txt, llms-full.txt, OpenGraph, Twitter card, and Article JSON-LD.
- Citation readiness: answer-first opening, source URL at the point of use, REPORTED or DERIVED label, unit, period, retrieval date, canonical author byline, and explicit limitations.
- No promise of ranking, traffic, conversion, or AI citation. No keyword stuffing and no invented authority.
- A GEO citation audit needs a frozen prompt panel and an x/N result per engine. A single prompt is a demo, not evidence.

## Hard gates

- A draft with any HIGH finding is not read by the owner as final.
- No article enters the published allowlist from this workflow without an explicit owner instruction.
- No monid spend is authorised by this workflow. A source that needs a paid endpoint is skipped unless the owner says otherwise.
- Writers and QA agents never edit routes, configs, sitemap, llms files, or the allowlist.

## Local verification commands

- `node --check` on any script changed for the batch.
- `node scripts/check-mdx.mjs`.
- `npx tsc --noEmit`.
- `npm run build` before any owner-facing preview beyond a dev server.
- `curl` or browser check for HTTP 200 on each new local route.
