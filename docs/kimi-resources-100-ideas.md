# 100 article ideas from Kimi `/resources` (ideation only)

Status: **ideasi, bukan draft**. Dibuat 2026-11-25.

## Method

- Parsed **681 unique articles** from `https://www.kimi.ai/resources/`.
- Shortlisted **355** that are remotely adjacent to the site (SEO, AI search, agents/skills, data/evaluation, web dev, docs/research); excluded 3D, wallpaper, templates, listicle-only converter content, and other generic program-SEO topics.
- Deduplicated against **1,060 existing MDX articles**, **219 unpublished drafts**, and **53 queued entries** by slug and title tokens. Every idea below has a different working title from anything currently on disk.
- Applied the site's POV: **evidence-first**, **curation over volume**, **honest ceilings**, Indonesian practitioner context where relevant. No idea is a rewrite of Kimi's wording.

## Evidence codes

| Code | Artifact already in the repo/site |
|---|---|
| `KURASI` | 1,004 templated articles → curated allowlist; structural facts recorded, no traffic claim |
| `BTC` | BTC monthly study: walk-forward, 92.5% model vs 94.0% zero-parameter rule, Holm p=1.0, conformal range |
| `RAG` | RAG research agent with `number_audit` — 193 checks against retrieved files |
| `NEXT` | This Next.js 16 site: raw HTML/curl captures, OG images, `llms.txt`, `llms-full.txt`, JSON-LD |
| `SEO` | DNS/TLS/404/5xx captures, 1,007→41 URL migration, 308 redirects |
| `WP` | Maison WooCommerce theme: permalinks, WCAG 2.2 AA, Gutenberg/ACF blocks |
| `SKILLS` | 44 skills installed globally in OpenCode v2; SKILL.md discovery/precedence observed |
| `BARU` | Needs a new experiment or measurement before it can be written honestly |

Tier: **P1** = can be written from existing evidence; **P2** = needs minor verification; **P3** = needs new work (`BARU`).

---

## A. Technical SEO & crawlability (1–25)

| # | Kimi source | Working title | POV / evidence hook | Tier |
|---|---|---|---|---|
| 1 | `web-development-best-practices` | What Actually Ships in the HTML of a Next.js 16 Page | Inspect the response, not a checklist; raw curl from this site | P1 |
| 2 | `website-redesign` | A Redesign That Keeps 1,007 URLs Alive: The 308 Decision Log | Decision record over redesign aesthetics | P1 |
| 3 | `website-redesign-tools` | Which Redesign Checks Can Be Automated, and Which Need a Human | Tool list → audit boundary | P2 |
| 4 | `web-development-vs-app-development` | Web App vs Website SEO: The Rendering Boundary That Matters | SSR/CSR/SSG evidence from this repo | P1 |
| 5 | `custom-web-application-development` | When a Custom Build Buys You Crawl Control | Cost framed as control, not features | P1 |
| 6 | `web-application-development` | What a Beginner Web App Tutorial Leaves Out About Indexing | Honest ceiling of beginner guides | P2 |
| 7 | `how-to-build-a-website-from-scratch` | Building From Scratch vs Keeping the URLs You Already Have | Migration evidence beats greenfield advice | P1 |
| 8 | `how-to-build-a-website` | Ten Steps, One Crawler Constraint: Where Tutorials Break SEO | Step-by-step audited against a real response | P2 |
| 9 | `how-to-design-a-website-for-free` | The Hidden Cost of a Free Website: Headers You Cannot Change | Constraint-first, not price-first | P2 |
| 10 | `create-websites-with-ai` | AI-Built Sites: Check the Response Before the Design | Evidence gate applied to AI output | P1 |
| 11 | `best-website-builders` | Website Builders Through a Crawler's Eyes | What can actually be inspected | P2 |
| 12 | `mvp-website` | MVP Website Checklist: The SEO Fields You Cannot Add Later | Reversible vs irreversible decisions | P1 |
| 13 | `best-web-page-design-software` | Design Tools Don't Decide Indexability, Headers Do | Category correction with a curl example | P2 |
| 14 | `design-to-code-tools` | Design-to-Code Output: What a Crawler Sees on First Fetch | First-fetch test, not visual fidelity | P2 |
| 15 | `visual-coding` | Visual Coding and the Raw-HTML Ceiling | What the abstraction hides | P2 |
| 16 | `visual-coding-softwares` | Six Visual Coding Tools, One Test: Can You Read the HTML? | Same test across tools, no ranking theatre | P3 |
| 17 | `how-to-create-a-portfolio-website` | A Portfolio Built to Be Cited: llms.txt, JSON-LD, and the Burst Mistake | Self-case study with curation facts | P1 |
| 18 | `portfolio-website-examples` | 20 Portfolio Examples, Audited for Crawlability | Structure-only audit, no traffic claims | P3 |
| 19 | `best-website-builders-for-portfolios` | Portfolio Builders: Where robots.txt and Canonical Live | Inspectable controls per platform | P2 |
| 20 | `blog-website-examples` | Blog Examples Without the Traffic Claim | Structural facts only; anti-vanity metric | P2 |
| 21 | `how-to-create-blog-website-for-free` | Free Blog, Paid Mistake: Slug Collisions at 1,004 Articles | 21 colliding slugs as evidence | P1 |
| 22 | `best-free-blog-website-builders` | Free Blog Platforms: What Their Sitemaps Reveal | Sitemap as inventory, not growth hack | P3 |
| 23 | `saas-website-examples` | SaaS Sites: Documentation Routes as Crawl Assets | Internal linking from this site's docs | P2 |
| 24 | `how-to-make-an-online-store-website` | Product URLs Before the Storefront: The Faceted-Navigation Decision | WooCommerce theme: what was not implemented | P1 |
| 25 | `best-no-code-website-builders` | No-Code Builders: What a 404 Capture Proves | Live 404 capture as boundary | P1 |

## B. AI search / GEO and agent positioning (26–50)

| # | Kimi source | Working title | POV / evidence hook | Tier |
|---|---|---|---|---|
| 26 | `seo-skills-for-agents` | I Ran 13 AI SEO Skills on a 1,004-Article Site. Here's What I Kept | Curation decision as the answer | P1 |
| 27 | `research-agent` | What a Research Agent Actually Retrieves: A 193-Check Audit | `number_audit` as verifiable artifact | P1 |
| 28 | `ai-research-tools` | Research Tools Ranked by Citation Verifiability, Not Features | Deep URLs over homepages | P2 |
| 29 | `best-ai-deep-research-tools` | Deep Research Output: Where the Citation Chain Breaks | Failure-mode taxonomy from RAG work | P2 |
| 30 | `best-ai-for-academic-research` | Academic Research Tools: Deep-Link Sources or Homepages? | Source-depth rule applied | P2 |
| 31 | `best-ai-research-assistants` | Research Assistants and the "As the Article Warns" Failure | Banned sentence pattern from the evidence gate | P1 |
| 32 | `ai-paper-reviewer` | AI Paper Reviewers: What a Review Cannot Verify | Honest ceiling, not a tool ranking | P2 |
| 33 | `agent-harness` | Agent Harness in OpenCode v2: Skills, Permissions, Precedence | Observed while installing 44 skills | P1 |
| 34 | `ai-agent-vs-ai-assistant` | Agent vs Assistant: Who Owns the Last Step | Decision criterion, not feature table | P1 |
| 35 | `ai-virtual-agent` | Virtual Agents: From Answer to Completed Task—What Gets Logged | Run registry as the artifact | P2 |
| 36 | `personal-ai-agent` | A Personal Agent You Can Audit: Run Log + Human Gate | Read-only default, explicit gate | P1 |
| 37 | `ai-powered-personal-assistant` | Personal Assistants: Which Actions Need Confirmation | Least privilege in practice | P2 |
| 38 | `ai-agent-vs-llm` | Agent vs LLM: A Costed Decision Tree | Cost per decision, not per token | P1 |
| 39 | `ai-agent-use-cases` | 20 Agent Use Cases, Sorted by What Can Be Measured | Measurement-first taxonomy | P2 |
| 40 | `types-of-ai-agent` | Six Agent Types: Where Overlap Creates Double Counting | Taxonomy critique, not definitions | P2 |
| 41 | `autonomous-ai-agent` | Autonomy Levels and the Gate You Should Not Remove | Human gate from agent permissions work | P1 |
| 42 | `ai-agent-builder` | Building an Agent: The Artifact You Need Before Step One | Evidence gate before implementation | P2 |
| 43 | `ai-agent-workspace` | Agent Workspaces: Where the Run Log Actually Lives | Filesystem-level provenance | P2 |
| 44 | `ai-cowork` | Parallel Agent Work: Merge Conflicts in Prose, Not Just Code | Disjoint-file batching observed in this repo | P3 |
| 45 | `local-ai-agent` | Local Agent, Local Evidence: What Stays on Disk | Local storage as audit trail | P2 |
| 46 | `kimi-work-introduction` | Desktop Agents and the Read-Only Default | Permission posture as design choice | P2 |
| 47 | `ai-for-business` | AI in Business: Separate the Decision From the Dashboard | No invented outcomes | P2 |
| 48 | `ai-in-business-examples` | Ten AI Business Examples Without Invented Outcomes | Claim labels (ASSUMED/VERIFIED/DERIVED) | P1 |
| 49 | `one-person-company` | One-Person Company: The Measurement Stack That Replaces a Team | Run log, allowlist, frozen holdout | P3 |
| 50 | `communication-skills-for-agents` | Agent Communication Skills: When a Summary Hides the Evidence | Summary vs artifact distinction | P2 |

## C. RAG, data analysis and evaluation (51–75)

| # | Kimi source | Working title | POV / evidence hook | Tier |
|---|---|---|---|---|
| 51 | `data-analysis-skills-for-agents` | 18 Data Analysis Skills: Which Survived a Real Study? | BTC study as the survival test | P1 |
| 52 | `ai-tools-for-data-analysis` | AI Data Analysis Tools: Where the Number Comes From | Provenance per figure | P2 |
| 53 | `ai-for-data-analysis` | From Question to Verified Answer: The Four Checks | Method from the RAG audit | P1 |
| 54 | `spreadsheet-skills-for-agents` | Spreadsheet Skills for AI: Keep the Formula, Audit the Output | Reproducibility over convenience | P2 |
| 55 | `chart-skills-for-agents` | AI Charts That Survive Review: A Tufte Pass | `tufte-data-viz` skill installed locally | P2 |
| 56 | `excel-formulas-for-data-analysis` | Excel Formulas vs Python: When the Worked Example Diverges | Cross-check with BTC numbers | P2 |
| 57 | `business-intelligence-and-business-analytics` | BI vs Analytics vs Data Science: A Pipeline Map | BTC pipeline as the map | P1 |
| 58 | `business-data-analysis` | Business Data Analysis: The Question Before the Query | Question-first workflow | P2 |
| 59 | `what-is-data-collection` | Data Collection for Time-Series: Where Leakage Begins | Walk-forward and leakage control | P1 |
| 60 | `data-collection-tools` | Collection Tools: Provenance Fields You Must Keep | Dataset source beside each figure | P2 |
| 61 | `ai-data-collection` | AI Data Collection and the Synthetic-Data Boundary | IBM synthetic dataset limitation | P2 |
| 62 | `automated-reports` | Automated Reports: The Signature That Makes a Number Trustable | Owner, window, definition | P2 |
| 63 | `automation-reporting-tools` | Reporting Tools: ASSUMED / VERIFIED / DERIVED in Practice | Label scheme already used on site | P1 |
| 64 | `literature-review-templates` | Literature Review Templates That Preserve Source Boundaries | No "as the X article argues" | P2 |
| 65 | `how-to-write-literature-review` | Writing a Review Without Turning Sources Into Claims | Evidence gate rule | P2 |
| 66 | `research-writing-skills` | Research Writing: The Sentence You Must Delete | Banned hearsay pattern | P1 |
| 67 | `academic-writing-skills-for-agents` | Academic Writing Skills and the Citation-Check Step | 193-check audit as model | P2 |
| 68 | `report-writing-skills-for-agents` | Report Workflows: What Goes in the Appendix | Audit trail over polish | P2 |
| 69 | `technical-design-document` | TDD for AI Projects: Decision, Not Documentation | Negative result belongs in the doc | P1 |
| 70 | `technical-design-document-templates` | Ten TDD Templates, One Test: Does It Record the Negative Result? | Template audit against BTC | P3 |
| 71 | `software-testing-skills` | QA Skills for Agents: What a Passing Test Does Not Prove | 193 checks ≠ sound method | P1 |
| 72 | `ai-code-review-tools` | AI Code Review Tools: What They Catch and What a Human Must | Existing code-review article's complement | P2 |
| 73 | `project-management-skills-for-agents` | Project Metrics for AI Work: Count Decisions, Not Tickets | Decision log as the unit | P3 |
| 74 | `goal-setting-skills-for-agents` | Goal-Setting Skills: When a Target Becomes a Metric Trap | Frozen holdout vs moving goal | P2 |
| 75 | `product-manager-skills-for-agents` | PM Skills for AI: The Holdout You Need Before Launch | BTC holdout design | P2 |

## D. Agent skills and AI coding workflow (76–100)

| # | Kimi source | Working title | POV / evidence hook | Tier |
|---|---|---|---|---|
| 76 | `what-are-ai-skills` | What AI Skills Are in OpenCode v2: Discovery and Precedence | Path-derived IDs, source order observed | P1 |
| 77 | `agent-skills-examples` | Skill Examples That Actually Load: SKILL.md Anatomy | Frontmatter and supporting-file sample | P1 |
| 78 | `skill-development-skills-for-agents` | Writing a Skill From a Description: What Gets Lost | 8 Kimi skills reconstructed from descriptions | P1 |
| 79 | `create-skills` | From Document to SKILL.md: The Provenance Field | ORIGIN.md / metadata.json pattern | P2 |
| 80 | `opencode-skills` | 10 OpenCode Skills, Audited by Source and Precedence | Local install as test bed | P2 |
| 81 | `claude-code-skills` | Claude Code Skills vs OpenCode Skills: Path Differences | Global discovery table compared | P2 |
| 82 | `cursor-skills` | Cursor Skills: What Transfers and What Doesn't | Portability limits, honest ceiling | P3 |
| 83 | `openclaw-skills` | OpenClaw Skills: The Local-First Boundary | Local vs remote execution | P3 |
| 84 | `install-opencode` | Install OpenCode on Mac: Where Global Skills Live | `~/.config/opencode/skills` verified | P1 |
| 85 | `opencode-api` | OpenCode API: Wiring a Model Without Leaking the Key | Env substitution over literals | P2 |
| 86 | `coding-cli-tools` | AI Coding CLI Tools: The Review Gate After Each Run | Human review step mandatory | P2 |
| 87 | `coding-skills-for-agents` | Coding Skills: The "Don't Touch the Repo" Default | Read-only default in this session | P1 |
| 88 | `agentic-coding` | Agentic Coding to Production: The Human Checklist | Review gate from this repo's changes | P1 |
| 89 | `coding-plan` | Coding Plans and Real Cost: Meter the Decision, Not the Seat | Inference-cost-per-decision analogue | P2 |
| 90 | `kimi-code-introduction` | Terminal Coding Agents: When the Shell Can Read Secrets | Permission boundary, not features | P2 |
| 91 | `hermes-agent` | Hermes Agent: Self-Evolution Claim vs Verified Boundary | Claim-status labelling | P3 |
| 92 | `claude-code-api` | External APIs in Claude Code: What the Config File Can't Do | Config vs runtime boundary | P2 |
| 93 | `kilo-code-api` | Kilo Code API Setup: The Retry Policy You Must Write | Retry + cost ceiling | P2 |
| 94 | `trae-api` | Trae API: Connect a Model, Then Audit the Output | Output audit after connection | P2 |
| 95 | `roo-code-api` | Roo Code API: Same Endpoint, Different Failure Mode | Failure-mode comparison | P3 |
| 96 | `droid-api` | Droid API Setup: What Changes When the Model Is Custom | Custom model verification | P3 |
| 97 | `codex-api` | Codex API Integration: Schema, Retries, and Cost Ceiling | Structured output + retry | P2 |
| 98 | `zed-acp` | Zed ACP: Agents in the Editor and the Permission Prompt | Permission UX as evidence boundary | P3 |
| 99 | `how-to-install-claude-code` | Installing a Coding Agent: The Uninstall Checklist | Reversibility as a decision criterion | P3 |
| 100 | `how-to-use-claude-code` | First Week With a Coding Agent: What to Log From Day One | Run registry, not productivity folklore | P2 |

---

## Next step (not done here)

- Pick 10–15 P1 ideas, then verify each against the evidence gate in `docs/publishing-cadence.md`.
- Only then write drafts; keep them outside `src/lib/curated-slugs.ts` until promoted, and stagger `date` values.
- Do **not** schedule P3 ideas until the experiment is actually run — no invented numbers.
