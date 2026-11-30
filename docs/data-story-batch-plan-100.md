# Data Stories Batch Plan

**Status:** active plan, 2026-11-30
**Current count:** 900 completed data notes. Business operations 103, Consumer 102, Demography 102, Energy 103, Health statistics 101 (all at or above the 100-note floor).
**Target:** 900 total data stories. Batches 1 to 50 completed.
**Publishing:** local only until the owner explicitly asks to push.

## Anti-spam rules

- One article answers one specific question tied to one primary source.
- No article is created from a dataset that is already used by another story with the same question.
- Titles do not follow one repeated template. Use question titles, declarative titles, comparison titles, and time-span titles in rotation.
- Section headings rotate among the canonical ratio variant, level variant, comparison variant, and explainer variant.
- Article length varies with the question. Do not pad to a target word count.
- `date` values are staggered across weeks and months. A batch is written together, not published together.
- Opening paragraphs do not reuse the same sentence pattern.
- Charts alternate between horizontal bar and line views, generated from the source values.
- Internal links point to related notes, dataset pages, and the analytics hub, not only to one hub page.
- Every article has source-specific limitations. No shared boilerplate limitation block.
- No keyword stuffing, no ranking promise, no traffic promise, no AI citation promise, no fabricated authority.

## Ledger

The canonical ledger is docs/data-story-ledger-100.json. It tracks slug, batch, source URL, question, structure variant, scheduled date, and QA status.

No slug or title may be reused. The ledger is checked before a writer subagent starts.

## Batch schedule

- Batch 1: 11 SEC company notes. Published.
- Batch 2: 10 broad-source notes. Local, QA passed.
- Batch 3: 10 notes, macro and international indicators. Local draft.
- Batch 4: 10 notes, public finance and labour.
- Batch 5: 10 notes, health, education, and demography.
- Batch 6: 10 notes, energy, trade, and commodities.
- Batch 7: 10 notes, company operations and markets.
- Batch 8: 10 notes, technology and platform metrics.
- Batch 9: 10 notes, regional and city-level series.
- Batch 10: 9 notes, mixed gaps from the ledger.
- Batches 11 to 20: 100 broader-source notes from verified FRED and World Bank endpoints.
- Batches 21 to 30: 100 additional primary-source notes with Value Editor and anti-template gates applied from drafting.
- Batches 31 to 40: 100 more sourced notes, including the SI.POV.DDAY poverty families.
- Batches 41 onward: priority expansion for Business operations, Consumer, Demography, Energy, and Health statistics. Each category must reach at least 100 relevant notes.
- A note may carry several categories in its domains field when one primary-source series supports more than one reading.

Each batch runs writer subagents, QA subagents, graphic generation, registry update, and SEO/GEO verification before local review.

## Date staggering

Notes inside one batch receive dates spread across several weeks. The site cadence stays at 10 to 20 promotions per month. A batch may be written together, but it is not treated as a publish burst.

## Gate

Every story must pass data QA, graphic QA, English consistency, template compliance, and the SEO/GEO gate. A story with a high or medium finding is repaired or dropped.

## Scope control

This plan creates 100 data stories, not 100 templates. If a source cannot support a distinct question, it is skipped. The ledger may end below 100 if quality rules require it.
