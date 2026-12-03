# Data Story Template

**Status:** active standard, 2026-11-29
**Scope:** short, source-backed data stories in English on novandri.com. No paywall, no invented values.
**How to use:** copy this file to the target content path, change the extension to `.mdx`, and replace every `{{placeholder}}`. Remove the instructions and keep the structure.

The publishable files use `.mdx`. This `.md` is the authoring standard, not a live route.

## Rules that cannot be relaxed

- Write the entire data story in English. Keep unit names, metric names, and section headings in English.
- Every number is labelled `REPORTED` from a named source or `DERIVED` from a calculation we performed.
- No placeholder, invented value, or convenient rounding remains at publish time.
- Prefer the primary document. If only an aggregator is reachable, name it and state that the original document was not accessed.
- Do not copy a chart image, XLS file, or full table from another publisher. Write our own table and chart from the sourced figures.
- Do not claim first-hand collection unless we actually collected the data.
- Do not bypass a paywall or imply that a paid source is free elsewhere.
- One data story answers one question. Split separate questions into separate files.
- No em dashes in prose. Use short clauses instead.
- Every figure carries its unit and period.
- Share-change rows state the direction in words, either Share decline or Share increase, and show the absolute magnitude in percentage points.

## Tone

Write like a data desk. One short declarative sentence gives the answer. The next lines give the table, the limited interpretation, and the gaps. No preamble such as "In this article we look at". No rhetorical questions. No words such as "deep dive", "unpack", "surprising", or "surge" unless the source itself uses them and we mark them as a quote. No first person about experience we do not have. Judgement comes last and stays inside what the source supports.

## Graphics

Use images only for graphics. Do not add a client-side chart library, a live chart component, or a runtime data fetch to a data note. A graphic is a static PNG or WebP generated from the exact figures in the Key figures table.

- One data story uses one graphic unless the question needs a second view. Every graphic answers the same single question as the article.
- Save the file under public/images/data-notes/<slug>-1.png. Keep the source data in the article table.
- Render with next/image, set explicit width and height, provide a responsive sizes value, and add a caption that names the metric, unit, period, and source status.
- Alt text names the metric, place, period, and the main reported or derived value. No decorative alt text.
- Generate the image from the same verified dataset as the table. Do not retype values into a design tool by hand.
- Do not copy a chart image, logo, XLS file, or branded graphic from the source publisher.
- Do not invent axis labels, truncate an axis, distort visual scaling, or add a value that is not in the table.
- If a figure cannot be shown accurately as an image, omit the graphic. The table remains the source of truth.

Image QA before publish:

- Every value, unit, and period in the graphic matches the Key figures table.
- The caption names the source and states whether the plotted values are REPORTED or DERIVED.
- The image loads at 390 px with no page-level horizontal overflow.
- The file exists in the repo and is committed with the article.

## Frontmatter

```yaml
---
title: "{{Place and metric, with period}}"
description: "{{One sentence, at most 180 characters, states metric, place, and period}}"
date: "{{YYYY-MM-DD}}"
updated: "{{YYYY-MM-DD}}"
kind: "Data note"
domain: "{{Macro|Regional finance|Demographics|Labour|Energy|Marketing|Other}}"
region: "{{Indonesia|Province|Regency|United States}}"
period: "{{Jan-Nov 2026|Q3 2026|...}}"
author: "{{Must match site.author.name}}"
tags:
  - "Data note"
  - "{{Domain-specific tag}}"
source_title: "{{Exact title of the source document or page}}"
source_url: "{{Deep URL, not a homepage}}"
source_published: "{{YYYY-MM-DD}}"
retrieved_at: "{{YYYY-MM-DD}}"
graphic: "{{Image path under public/images/data-notes, or omit if no graphic}}"
---
```

Data notes use their own tag whitelist. Do not reuse an article tag unless the meaning is identical.

## Body

{{One paragraph of 40 to 60 words. State the main figure, the place, the period, and the single thing that matters. Start with the answer.}}

## In short

Every data note opens with an `## In short` block of two or three sentences before the body paragraph above. It answers the manifest `question` in plain English using only figures already present in the article. State the direction, the size of the move, the period, and one honest boundary, for example that the source gives no reason for the change. Do not introduce a cause, a recommendation, or a business outcome. Do not call this block an insight. It is a plain-language summary of the same REPORTED and DERIVED figures, not a new interpretation.

## Key figures

| Metric | Value | Unit | Period | Status | Source |
| --- | --- | --- | --- | --- | --- |
| {{Metric name}} | {{Figure exactly as reported}} | {{Currency unit|percent|people}} | {{Period}} | REPORTED | [{{Source short name}}]({{source_url}}) |
| {{Derived metric}} | {{Computed figure}} | {{Unit}} | {{Period}} | DERIVED | Calculated from the rows above |

## What the figures show

{{Two to four sentences. Only what the source supports. Compare only with the same metric, the same place definition, and the same period. State explicitly when two figures are not comparable.}}

## How the derived figures were calculated

{{For each DERIVED row, write the formula in words. Pattern: remaining budget equals total budget minus realized spending. Do not show a formula for a figure that was not computed.}}

## What we did not verify

- {{Document behind a login, translation notice, missing methodology, incompatible definitions, or any other gap}}
- {{If there is no gap, write: The primary document was not checked beyond the cited page.}}

## Sources

- {{Source title}}, {{publisher}}, published {{date}}, retrieved {{date}}, {{url}}. {{Note if the page is an AI translation of another language version.}}
- {{Secondary source, if used}}, with the reason it was needed.

## Related data notes

- [{{Related data note title}}](/data-analytics/notes/{{slug}})

## Level metric variant

Use this variant when the source reports levels instead of a ratio. The source still has to be primary and the figures still have to be fetched, not estimated.

- Section headings are Key observations, What the figures show, How the derived figures were calculated, What we did not verify, Sources, and Related data notes.
- The `## In short` block comes before the first body paragraph and names the first, previous, and latest observations in words.
- The Key observations table uses Period, Value, Unit, Status, and Source. Every source row is REPORTED.
- Put the latest value in the first two sentences. State the period and unit next to it.
- Derived rows describe the absolute change and the percentage change from the first point to the latest point, and from the previous point to the latest point.
- Direction rows use Level increase or Level decrease with the absolute magnitude. Do not leave a signed value without a direction word.
- If a source mixes monthly, quarterly, and annual observations, keep each series in a separate article.

## Depth floor and data storytelling

A citable page needs more than a table. Match the useful depth of a top search result without inflating the article or inventing context.

- Lead with the number and the change. The first two sentences answer the question.
- Define the metric, unit, denominator, population, geography, and period before interpreting it.
- Add a baseline paragraph. Show the first observation, the previous observation, and the latest observation in words, not only in the table.
- Add a context paragraph only when the source states it. If the source gives a policy rationale, method note, revision note, or related indicator, cite it with a deep URL. If it does not, say the reason is not stated in the source.
- Add a comparison paragraph only for the same metric, same definition, and comparable period. If definitions differ, say so and do not rank the figures.
- Add a limits paragraph that names what the series cannot prove. No causality, forecast, or recommendation unless the source supports it.
- The article is complete when a reader can quote the number, explain what it measures, say how it moved, and name what is still unknown.
- Do not add length for its own sake. Every paragraph must carry a definition, a comparison, a source-backed context, or a limit.

## Anti-spam variation gate

- No more than 30 percent of articles in one batch may open with the same sentence pattern.
- Rotate section emphasis across a batch. Not every article must use the same optional section in the same position.
- Vary closing language. Do not repeat one CTA or one final sentence across the batch.
- The Value Editor must mark at least three source-specific sentences per article. If those sentences can be moved to a sibling article without becoming false, the article fails the variation gate.
- Run a swap test on each article. Move one explanatory paragraph into a sibling article from the same batch. If it still reads as true without changes, rewrite it with source-specific context.
- Country or indicator substitution alone does not make a distinct article.
- Do not write sentences about what a sibling article would or would not say, or about hypothetical unit substitutions no reader asked for. State the comparison boundary once, in one direct sentence.
- Every article needs at least three source-specific sentences that cannot be copied into another article in the batch without becoming wrong.
- Vary related links and closing language. Do not repeat one boilerplate paragraph across the batch.

## SEO and GEO

Treat the page as both a search result and a citable source. No ranking or citation outcome is promised.

- Title states company, metric, and latest fiscal year. Keep it under 60 characters when possible.
- Description states metric, company, period, and source basis. Keep it at most 180 characters.
- Slug is lowercase kebab case and stable. Canonical URL points to /data-analytics/notes/<slug>.
- One H1 matches the title. Use H2 for Key figures, What the figures show, How the derived figures were calculated, What we did not verify, Sources, and Related data notes.
- Opening paragraph answers the question before any background. Put the main figure in the first two sentences.
- Place primary source links early in the body and repeat them in Sources with retrieval date.
- Label every number REPORTED or DERIVED. State period, unit, and source next to the figure.
- Include the canonical author byline with the existing portrait. Do not invent credentials.
- Internal links must resolve. Link back to /data-analytics and to at least one related data note.
- The page must be listed in sitemap.xml and llms.txt. Its prose must be included in llms-full.txt.
- Metadata includes title, description, canonical URL, OpenGraph, and Twitter card. Add Article JSON-LD with author, datePublished, dateModified, and mainEntityOfPage when the route supports it.
- No keyword stuffing. No promise of rankings, traffic, conversions, or AI citations. No fabricated author authority.
- Do not measure GEO from one prompt or one engine. A citation audit must freeze its prompt panel and report x/N per engine.

## QA before publish

- `node scripts/check-mdx.mjs`
- `node scripts/check-articles.mjs`
- `node scripts/check-title-duplicates.mjs` once data notes enter the registry
- `npx tsc --noEmit`
- `npm run build`
- One QA agent compares every `REPORTED` row with the source and recomputes every `DERIVED` row.
- The graphic uses an image only. No chart library, live chart component, or runtime data fetch.
- A QA agent compares every value, unit, and period in the graphic with the Key figures table.
- SEO check: title length, description length, canonical URL, one H1, H2 structure, internal links, sitemap entry, llms.txt entry, llms-full.txt prose, metadata, and JSON-LD.
- GEO check: answer-first opening, source links near the claim, REPORTED and DERIVED labels, retrieval date, canonical byline, no ranking or citation promise, no fabricated authority.
- Batch variation check: no more than 30 percent repeated opening patterns and a passed swap test for every article.
