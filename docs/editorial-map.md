# Editorial Map — 4 Desks, 1 Lens

**Status:** active, 2026-11-22
**Published:** 72 articles · **Target:** 500 · **Remaining:** 428
**Supersedes:** the three-cluster restriction in `publishing-cadence.md`

## The decision

The earlier three-cluster plan was too narrow. The publication is not defined by a single topic; it is defined by a **standard of thinking** applied across four desks.

**Publication:** `NOVANDRI — Technology. Business. Ideas.`

**Lens:** evidence-based decisions under uncertainty. Every article must show how to decide honestly with the evidence actually available — not merely explain a topic.

## Four desks

| Desk | Allocation of remaining 428 | Evidence requirement |
|---|---:|---|
| Technology & AI | 120 | Runnable artifact, repository, log capture, or measured experiment. No claims from benchmark leaderboards without task/sample/baseline/date. |
| Business & Marketing | 110 | First-hand operational experience or a documented case with named sources. No unconstrained conversion or revenue claims. |
| Markets, Finance & Trading | 110 | **YMYL.** Educational only. Official data or explicitly labelled hypothetical. No buy/sell recommendations, no invented returns, no personalized advice. |
| Ideas & Practice | 88 | First-hand reflection tied to a verifiable event. No generic motivation, no invented career history. |

Desks are an editorial convenience, not silos. One phenomenon may be examined from several desks, but each article keeps one dominant reader need.

## The lens test (mandatory before an article enters the allowlist)

For each draft, answer in one sentence:

> Does this article show how to make a more honest decision with the evidence available?

If the answer is "it explains a topic clearly" but not "it changes how a reader decides", the article is not ready. Reject it or rewrite it around a decision.

Additional desk-specific gates:
- **Technology & AI:** every number traces to an artifact or a named source with a deep URL.
- **Business & Marketing:** distinguish observed behavior from interpretation; never treat attribution as causal lift by default.
- **Markets/Finance/Trading:** carry a visible educational-only note; state assumptions, uncertainty, and horizon; never claim a tradable edge without economic evaluation.
- **Ideas & Practice:** the author must have actually lived the thing described.

## Standing exclusions

These stay in the archive and are never promoted:

- Generic "X costs explained" / "X metrics that matter" variants with no first-hand source.
- Industry verticals the author has no access to (agriculture, healthcare operations, hospitality, manufacturing, logistics).
- Any article whose only original contribution is a reformulation of public documentation.

## Workflow

1. Writer agents produce drafts in disjoint batches. They never touch the allowlist.
2. A dedicated QA agent reviews every draft against `docs/article-qa-protocol.md` **plus the lens test above**, fixes in place, and issues APPROVED / APPROVED WITH FIXES / REJECTED.
3. Only QA-approved slugs are promoted by the orchestrator, then built, deployed, and verified live.
4. Cadence: 10–20 promotions per month, staggered. No burst of hundreds.

## Current queue state

- Published: 72
- In QA / drafting: tracked in `docs/publishing-cadence.md`
- Remaining to 500: 428

## Note on the finance desk

The author's strongest finance asset is the BTC study's negative result: a 92.5% model lost to a zero-parameter rule, and the study explicitly refused to claim tradability. That is the model for every finance article — rigorous about what the numbers do **not** establish. It is the opposite of investment advice content.
