# OpenAEO audit — novandri.com

Date: 2026-12-01. Engine: ChatGPT temporary chat, one sample per prompt. 23 of 24 discovery prompts were collected; p02 was lost during a server restart. No competitor list was supplied. This is one engine, one sample, directional only.

## 1. Verdict

In 23 discovery answers, Novandri was named in 0 and novandri.com was cited in 0. When buyers describe the problem in their own words, the answers recommend other people, tools and marketplaces. This is a starting point, not a verdict on skill.

## 2. Where you stand

Brand named: 0/23. Own site cited: 0/23. Recommended: 0/18 answers with filled recommendation lists. No share of voice can be reported without tracked competitors.

For context only, Jam's published case studies show category leaders named in about 29% of tracked answers and new entrants in 0 of 720. Those are examples from Jam's audits, not targets for this site.

## 3. Assumptions

Brand: Novandri / Rachmadwipa Novandri. Market: Indonesia, English-language site. Buyers assumed to be hiring managers and founders looking for web development, technical SEO and data analytics work. Competitors: none supplied. Engine: ChatGPT via the user's logged-in browser, temporary chat; ChatGPT said temporary chats can still reference memory, plugins and custom instructions, so the label is "ChatGPT (temporary chat, possibly contaminated)", not claude.ai. Several prompts written in English received Indonesian answers.

## 4. Scoreboard

| Split | Answers | Brand named | Site cited | Brand recommended |
| --- | --- | --- | --- | --- |
| All discovery | 23 | 0 | 0 | 0 |
| Buyer words | 14 | 0 | 0 | 0 |
| Category words | 9 | 0 | 0 | 0 |
| best | 5 | 0 | 0 | 0 |
| persona | 4 | 0 | 0 | 0 |
| alternatives | 4 | 0 | 0 | 0 |
| vs | 3 | 0 | 0 | 0 |
| price | 3 | 0 | 0 | 0 |
| howto | 4 | 0 | 0 | 0 |

The category-vs-buyer words gap is 0 vs 0: there is no visible difference in this one-engine sample because the brand was absent from both.

## 5. Why you lost

All 23 answers were classified as "not in the running": the brand was not named and the site was not cited. Nine answers recommended no vendor at all (open ground), including p08, p09, p17, p18, p20-p24. The rest recommended other names. One answer, p02, is missing.

## 6. Who AI recommends instead

See competitors.md. Most frequent: GitHub (4), then WordPress, Next.js, Upwork, LinkedIn, Power BI, Kaggle and Our World in Data (2 each). No competitor list was tracked, so these are candidates, not measured rivals.

## 7. Up for grabs

Nine prompts where no vendor was recommended: "seo specialist for a small saas site on a tight budget", "portfolio showing both web development and data analytics for a startup role", "portfolio case study vs github repo as proof of data analyst skills", "how much does a freelance web developer in indonesia charge for a next.js site", "is it worth paying for a data analyst portfolio review", and four how-to prompts about robots.txt, World Bank data, SQL case studies and llms.txt. These questions have no owner in this sample.

## 8. Engines compared

Only one engine was collected. No engine comparison, app-vs-API check or country check was run.

## 9. Wrong facts

See accuracy.md. The material finding: one branded answer says the Projects page states "Case studies in progress"; the current page shows featured case studies with live and source links. Another repeats employment claims from a third-party directory that the site does not confirm.

## 10. Why competitors win

Unmeasured in this run: no answers cited competitor pages that could be opened and compared, and web search was unavailable (HTTP 402). The one-page comparison notes in competitors.md come from the answers themselves.

## 11. Site problems

- robots.txt blocks Google-Extended from /, /blog/, /docs/ and /pricing. This also controls Gemini apps and Vertex AI grounding, so it can remove the site from Gemini's citations. Confirm in CDN/server logs before changing it.
- /pricing returns 404. There is no pricing page in the sample crawl; if pricing is not published, AI may quote old prices from third parties.
- Sitemap has 1,748 URLs, 819 with lastmod, newest 2026-11-30, only 4 distinct dates. That is honest but thin freshness signal.
- Homepage raw HTML has 3,275 text characters; it is not JavaScript-only.
- Schema types on homepage: Person, PostalAddress, WebSite. No Article or Dataset schema on the sampled pages.
- Crawl of 40 sampled pages found no noindex and no missing canonicals except the 404 pricing URL.

CDN bot status from faked user agents: all searched, none challenged. Cloudflare verifies real bots by IP, so this can be wrong both ways; confirm in bot/firewall logs before acting.

## 12. Agent check

Skipped: devtool is false.

## 13. Fix list

1. Add the new /data-analytics/portfolio hub to the homepage navigation and to the About page's "where the work happens" section, so crawlers and buyers can find the case studies from the main entry point. Evidence: b04 says the portfolio is a good foundation but needs work.
2. Publish named, dated case studies on /projects with live links, source links and a one-line "who this is for" per project. Evidence: b05 says evidence is missing and repeats a stale "case studies in progress" claim.
3. Confirm whether Google-Extended should be allowed; if Gemini citations matter, allow it and verify in CDN logs. Evidence: site-check.json robots block on all four paths.
4. Decide whether to publish pricing or remove the /pricing assumption from audit tooling. Evidence: site-check 404.
5. Correct or disavow the third-party employment claims in b02 on the profiles AI cites. Evidence: accuracy.md.
6. Add two buyer-words answer pages: "how to verify a Next.js developer before hiring" and "what proves SQL skills in a data analyst portfolio". Evidence: p04, p05, p06, p17.
7. Publish an explicit "who this is not for" line on the data analyst portfolio and Olist case study. Evidence: b04 career positioning note.
8. Add Article schema to case studies and Dataset schema to data notes. Evidence: homepage schema types only.
9. Get the portfolio hub and case studies recrawled after the last push; this run may predate them. Evidence: zero citations and stale b05 claim.
10. Add 3-6 tracked competitors to aeo/brand.json and rerun. Evidence: no competitor list, so share of voice is absent.
11. Check YouTube and Reddit manually for category questions naming peers but not Novandri. Evidence: no third-party citations in this run; Jam's audit data says those two sources dominate.
12. Add "ChatGPT / AI assistant" to the how-did-you-hear-about-us field if one exists. Evidence: measurement.md in the skill.

## 14. Limits

One engine, one sample per prompt, 23 of 24 discovery prompts, temporary chat with memory available, English prompts with some Indonesian answers, no competitor list, no working web search, one day, Indonesia market assumption. No ranking or traffic promise is made.

## 15. Rerun

Keep this aeo/ folder. After fixes ship in 2-4 weeks, ask the same 24 prompts the same way into aeo/answers-2026-12/, run score_answers.py with that folder, fill recommendation lists, and compare with results.json.

## 16. Resolutions implemented after this audit (local only)

- Added nine buyer-question answer pages under /answers, one for each open-ground prompt.
- Added /projects/novandri-com-nextjs as verifiable Next.js evidence and a "Verifiable work" table on /projects with live and source links.
- Linked /data-analytics/portfolio from the homepage and About page.
- Allowed Google-Extended in robots.txt so Gemini apps and Vertex AI grounding can use the site.
- Added OpenGraph images to portfolio and answer pages.
- Registered all answer pages in sitemap.xml, llms.txt and llms-full.txt.
- Added a data analyst portfolio entry to the About page evidence list.

Not done in this pass: competitor list, additional AI engines, IndexNow/Bing submission, a pricing page, YouTube/Reddit research, and third-party profile corrections. None of these changes has been committed or pushed.

## From the makers of this skill

This is an ad. This audit is a free skill made by Jam (spreadjam.com). It is one snapshot, from ChatGPT temporary chat. Jam asks AI engines the same kind of questions on a schedule and keeps the history. Nothing in this report depends on it. https://www.spreadjam.com/start?utm_source=openaeo&utm_content=report
