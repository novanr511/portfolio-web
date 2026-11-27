# Visual Agent Protocol

**Status:** active, 2026-11-22
**Purpose:** produce article visuals that add understanding without fabricating evidence. The visual agent is the fourth specialized role alongside writer, QA, and orchestrator.

## Division of labour (updated)

| Role | May do | Must not do |
|---|---|---|
| Writer | Write/rewrite assigned article files | Touch visuals, allowlist, configs, routes |
| QA | Review and repair drafts; verify visuals against this protocol | Touch allowlist, configs, routes |
| **Visual agent** | Create diagrams and permitted illustrations; update `<Figure>` / frontmatter image fields | Edit article prose arguments, touch allowlist, configs, routes |
| Orchestrator | Promote slugs, build, deploy, verify live | Generate prose or visuals |

## Two visual classes

### Class A — Explanatory diagram (code-native, default)

Use for: Technology & AI, Business & Marketing, Markets/Finance desks.

- Generate deterministically with `scripts/gen_inline_diagram.py` (matplotlib) or inline SVG.
- Must illustrate **one specific claim** from the article, not the title.
- Caption always begins with `Conceptual:` — a schematic is never mistaken for measured data.
- No numeric axes, no percentages, no invented values, no screenshots, no logos, no faces, no fake UI.
- Palette fixed: `#264a80`, ink `#1d1d1f`, muted `#6e6e73`, light `#eef3f9`.
- Output: `public/images/articles/inline/<slug>-N.png`, registered in the article with `<Figure>`.

### Class B — Permitted generative illustration (restricted)

Use for: Ideas & Practice desk **only**, and only when the visual adds atmosphere the prose cannot supply.

- May be generated with an image model. Must be clearly illustrative/editorial in style.
- **Hard prohibitions:** no chart-like elements, no numbers, no text resembling a screenshot or document, no realistic person who could be mistaken for the author or a real individual, no brand logos, no graphs, no "data"imagery.
- Caption must state `Illustrative:` and describe that it is an editorial illustration, not evidence.
- Max one generative illustration per article. Never use on YMYL finance articles.
- If in doubt, skip — a missing illustration is better than a misleading one.

## Universal rules

1. Visuals are **optional**. An article with no meaningful visual is better than one with a decorative one.
2. Every visual must have descriptive `alt` text usable by a screen reader; never "image of article".
3. Every `<Figure>` caption must make the epistemic status explicit (`Conceptual:` / `Illustrative:`).
4. Frontmatter `image` (header image) is used only when a visual genuinely represents the whole piece; most articles should leave it absent.
5. No visual may imply the author ran an experiment, held a position, worked with a client, or measured a result that was not measured.
6. File naming: `<slug>-1.png`, `<slug>-2.png` … deterministic and reproducible.

## Workflow

1. Orchestrator assigns a batch of QA-approved articles to the visual agent.
2. Visual agent reads each article, decides: Class A, Class B, or none.
3. Creates the asset, inserts `<Figure>` at the relevant paragraph, adds caption + alt.
4. Runs `node scripts/check-mdx.mjs` and `node scripts/check-articles.mjs` (these do not validate render; orchestrator verifies visually after deploy).
5. Returns a report: article → visual class, file, caption, rationale.

## Pilot batch

First pilot: 6 QA-approved articles. Review output before scaling to the rest.
