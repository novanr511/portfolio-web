## Data Analyst Portfolio Standard

**Status:** active QA addendum, 2026-11-30
**Applies to:** entries flagged `portfolio_tier: true` in a batch manifest or listed in `docs/data-analyst-portfolio.json`.
**Does not replace:** `docs/data-story-template.md` or the SEO/GEO and anti-template gates. A portfolio entry must pass those first.

### Why this exists

A note that only reports a level is evidence, not a portfolio piece. A hiring manager needs to see the question, the decision, the method, the impact framing, and depth that cannot be produced by swapping a country code.

### Gate A — Business question

- The manifest carries a `business_question` field distinct from `question`.
- The first two sentences answer a decision-relevant question, for example where to act, what changed, or which option the data favours.
- Fails if the opening only states a value, a definition, or a scope.
- Fails if the article is a single-country, single-indicator level report with no decision framing.

### Gate B — Decision and recommendation

- The article has a `## What a manager should do next` section.
- It gives one to three actions, each tied to a specific REPORTED or DERIVED number from this article.
- It names at least one alternative action and explains why the data does not support it, or states what evidence would reverse the recommendation.
- It never invents a stakeholder, a client, a budget, or a business outcome.

### Gate C — Method and reproducibility

- The article has a `## How this was produced` section stating the source URL, retrieval date, unit, period, and the exact formula used for every DERIVED value.
- The manifest names a script path that exists in the repository, and the article links to it.
- If SQL, Python, pandas, or a plotting library was actually used, name the operation honestly. Do not claim tooling that was not used.
- QA must be able to recompute every derived figure from the manifest without reading prose.

### Gate D — Impact framing

- If a before/after metric exists in the source, state it with its REPORTED or DERIVED label and period.
- Otherwise state what the reader should measure next, with a named metric and a concrete threshold or comparison period.
- The article has a `## What would change this conclusion` section.
- Never claim revenue saved, conversion lifted, time saved, traffic gained, or ranking achieved without sourced evidence.

### Gate E — Depth

- The entry must not be a sibling of another portfolio entry with the same source and the same question.
- At least five source-specific sentences must fail a swap test against a sibling article.
- The analysis must include at least one cross-cutting angle: two or more countries, two or more indicators, or an explicit break point in the series.
- Prefer one brief that combines many notes over many near-identical single-country notes.
- At most one portfolio entry per indicator and country pair unless the second entry answers a genuinely different question.

### Verdict

QA issues two verdicts: the standard verdict and the portfolio verdict. `PORTFOLIO_PASS` requires PASS on all five gates. A standard PASS without `PORTFOLIO_PASS` must not be advertised as portfolio work.

### QA prompt addendum

When QA runs on a portfolio-tier entry, append this to the QA prompt:

Verify gates A through E from docs/data-analyst-portfolio-standard.md. Return portfolio_verdict as PORTFOLIO_PASS or PORTFOLIO_FAIL with one finding per failed gate, using the gate letter as the slug and exact file:line references. ok may be true only when both the standard verdict and portfolio verdict pass.
