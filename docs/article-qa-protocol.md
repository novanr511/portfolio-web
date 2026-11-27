# Article QA Protocol

**Status:** active, 2026-11-22
**Purpose:** separate article production from article verification. Writer agents produce drafts; a dedicated QA agent reviews and repairs them before promotion to the allowlist.

## Why this exists

A writer agent that grades its own work will pass its own mistakes. At 500 articles, a single unchecked pattern — a fabricated number, a self-referential citation, a broken link — multiplies across the archive. QA is a distinct role with permission to change the article and a mandate to reject a draft.

## Division of labour

| Role | May do | Must not do |
|---|---|---|
| Writer agent | Write/rewrite assigned article files | Touch the allowlist, configs, routes, or other agents' files |
| QA agent | Review, correct, and if necessary reject assigned article files | Touch the allowlist, configs, routes, or writer-assigned files outside its batch |
| Orchestrator | Promote approved slugs, build, deploy, verify live | Write article prose |

## QA checklist — every item is mandatory

### 1. Frontmatter
- `title` present and unambiguous; no accidental GEO/geographic collision.
- `description` ≤180 characters.
- `date` and `updated` are ISO dates; new work dated 2026-11-22.
- Tags are 2–4, all from the whitelist: Technical SEO, Crawlability, Structured Data, AI Search, RAG, Evaluation, Web Performance, WordPress, Machine Learning, Career, Data Engineering.
- No meta-workflow labels such as `Verified` or `Method`.

### 2. Structure
- Body 1,400–1,800 words.
- Every content H2 is a natural question.
- A 40–60 word direct answer paragraph sits immediately under each H2, before elaboration.
- No deprecated components: `<Lead>`, `<KeyPoint>`, `<Trap>`, `<PullQuote>`, `<Mark>`, `<Figure>`, `<KeyFigures>`.
- Ends with `## References & Further Reading`.

### 3. Prose integrity
- No "as the X article warns/argues/requires/advises/recommends" or any self-referential citation chain.
- No formulaic phrases: "The practical consequence is that", "Three consequences follow", "The hidden cost is", "sets a hard boundary".
- No invented credentials, clients, tests, traffic numbers, rankings, or citation counts.
- Every number must trace to a case-study file, a live command output, or a named source with a specific URL.
- Claims about measured outcomes must be explicitly labelled as not measured when no measurement exists.
- **Drifting-count check (mandatory):** reject any undated count of published articles, de-listed URLs, sitemap size, tag count, or llms.txt length. These change at every promotion. Acceptable forms: a stable qualitative phrase ("the curated set", "the great majority of the archive") or an explicitly dated snapshot ("as of 22 November 2026, the site published 41 articles"). Do NOT swap an old hardcoded number for a new one — it will be stale at the next release.
- **YMYL check (Markets/Finance/Trading desk):** a visible `> **Educational only.**` blockquote is required. Bold text such as `**Educational note...**` does not satisfy it. Reject any recommendation, named security to act on, invented return, or claim of author positions.

### 4. Links and sources
- At least one internal `/articles/...` link; all internal links resolve to on-disk slugs.
- 3–5 external sources with deep URLs. Bare homepages are not acceptable sources.
- Source claims match what the linked source actually says.

### 5. Verification
- `node scripts/check-mdx.mjs` passes.
- `node scripts/check-articles.mjs` reports no new violations.
- No trailing whitespace.
- `npx tsc --noEmit` still passes (no code was touched, but confirm).

## What QA may fix

Anything in the checklist: wording, frontmatter, links, references, structure, invented claims. Fix in place, do not create a parallel file.

## When QA must reject

Reject the draft — report it to the orchestrator and do not promote it — if:
- It contains a fabricated measurement or credential that cannot be removed without rewriting the article's central argument.
- More than three checklist items fail and the evidence base for the topic is missing.
- The article's premise depends on a source that does not exist or does not say what the article claims.

## QA report format

Return a short table:

| File | Verdict | Issues found | Fixes applied | Gate result |
|---|---|---|---|---|

Verdict is `APPROVED`, `APPROVED WITH FIXES`, or `REJECTED`.

## Current queue

QA is applied to every batch before promotion. Batch-six drafts are the first to follow this protocol end to end.
