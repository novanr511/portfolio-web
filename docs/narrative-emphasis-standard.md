# Narrative Emphasis Standard

**Status:** active option for individually assigned articles, 2026-12-01
**Applies to:** data notes and portfolio briefs explicitly assigned in a revamp batch
**Does not replace:** `docs/data-story-template.md`, `docs/data-analyst-portfolio-standard.md`, `docs/article-qa-protocol.md`

## Why this exists

A generated data note is a reference record. A reader can verify every number in it, but the prose gives no reason to stop. The narrative layer adds rhythm and one focal point per screen without adding a claim, a number, or a stakeholder that the source does not support.

This is an **option**, not a default. Do not bulk-apply it to the 899 generated notes. Apply it only to files named in an assignment.

## Component vocabulary

Components come from `src/components/article-emphasis.tsx` and are already registered in `mdx-components.tsx`. No new component is needed.

| Component | Maximum per article | Job |
| --- | --- | --- |
| `Lead` | 1 | Opening beat. May hold the single allowed question. |
| `KeyFigures` | 1 | Three or four figures with the source attached to each value. |
| `KeyPoint` | 2 | The one sentence a section exists to deliver. |
| `PullQuote` | 2 | The sharpest claim already supported by the article. No new number. |
| `Trap` | 1 | One common misreading of the figures. |
| `Mark` | 3 | Inline highlight of a phrase worth scanning. |
| `details` | 1 | A server-rendered "Show the calculation" reveal. |

Do not add a component past its maximum. Decoration is a failure, not style.

## Rules that cannot be relaxed

1. **One-line sentences are allowed.** Each sentence still has to carry a definition, a comparison, a source-backed fact, or a stated limit. A short sentence is not an excuse to drop a qualifier.
2. **One rhetorical question per article, inside `Lead` only.** It is answered in the same block. No rhetorical question in body prose. Generated notes keep `## In short` unchanged.
3. **No em dashes.** Use a period, comma, or colon.
4. **No new numbers.** Every numeric claim in the revision must already exist in the batch manifest, the cited source, or the pre-revision article. QA checks this against `git show HEAD:<path>`. A number that appears only inside a sentence explicitly comparing an unrelated sibling article or hypothetical unit conversion is not part of this article's evidence and may be removed with that boilerplate. QA records that removal as an intentional cleanup, not a lost article fact. Normalize equivalent display precision before comparing values, for example `16` and `16.000`.
5. **No new claim.** No cause, forecast, stakeholder, budget, business outcome, first-person experience, or recommendation beyond what the source supports.
6. **Preserve the source of truth.** Keep every original H2 heading, table, REPORTED or DERIVED label, figure, limitation, source link, and related link. Notes keep every section listed in `docs/data-story-template.md`.
7. **No client-side chart and no runtime data fetch.** `<details>` is allowed because it is server-rendered HTML. Do not add a chart library or a script tag.
8. **Write in English.** Keep unit names and headings in English.
9. **Keep figure values compact.** The large-value column contains the number only. Put its unit beside the period in the label, for example `2016 · per 100,000 live births`. Do not put a long unit phrase inside the large-value field; it will wrap into a tall, unbalanced stack on narrow screens.

## Rhythm pattern

Use this order when the article allows it:

1. `## In short` for notes, unchanged.
2. `Lead` with question and answer, or a one-sentence answer for briefs.
3. Two or three one-line sentences that name what matters.
4. `KeyFigures` with the decisive numbers.
5. `KeyPoint` with the reading rule.
6. Original sections, rewritten into shorter sentences with at most one `PullQuote` and one `Trap` each where useful.
7. `details` with the worked calculation, immediately before the derived table.
8. Original limitations, sources, and related links, unchanged.

## Handoff

The writer returns the file path, the components added, and a statement that no original H2 heading and no original number was lost. QA issues `NARRATIVE_PASS` or `NARRATIVE_FAIL` with a finding per failed rule and exact file:line references. A FAIL must be repaired and rechecked before the article is shown as narrative work.
