# Delisted Articles With Proven GSC Demand: Republication Audit

Date: 2026-12-12. Scope: article URLs present in the Search Console export (last 3 months to 2026-12-10) whose slug is absent from src/lib/curated-slugs.ts, so the live URL permanently redirects to /articles. No article was edited or republished for this audit.

## Summary

- Delisted URLs with impressions in the export: 87, totalling 496 impressions.
- Tier A (impressions >= 15 and at least 1,400 words, republication-ready after standard fixes): 2 articles, 66 impressions.
- Tier B (impressions >= 15 but under 1,400 words, needs expansion first): 6 articles, 215 impressions.
- Tier C (under 15 impressions each): 79 articles, 215 impressions. Recommendation: leave delisted.

Tier thresholds are editorial choices for this audit, stated so they can be challenged: 15 impressions over 3 months separates measurable demand from noise in this export, and 1,400 words is the bottom of the range this site currently publishes (most revamped articles are 1,600 to 2,200 words).

## Tier A: republication-ready after standard fixes

| Article | Imp | Pos | Words | New tags if republished as-is | Inbound from live articles |
| --- | ---: | ---: | ---: | --- | ---: |
| e-commerce-vs-brick-and-mortar-the-economics-of-retail-channels | 46 | 32.85 | 1550 | Unit Economics | 2 |
| shrinkage-metrics-that-matter | 20 | 31.3 | 1689 | none | 1 |

Standard fixes before republication, same pattern as the sell-in article: keyword-led title check, meta description at or under 160 characters, definitional lead if missing, tag cleanup (drop tags that belong to no live category), updated date, and one inbound link improvement where missing. E-commerce vs brick-and-mortar already received an "In short" section in the previous wave while delisted; its only new tag is Unit Economics, which should be dropped or mapped rather than allowed to become a one-article category.

## Tier B: expand first, then republish

| Article | Imp | Pos | Words | New tags | Inbound | Note |
| --- | ---: | ---: | ---: | --- | ---: | --- |
| inventory-financing-for-beginners | 63 | 43.35 | 888 | Method | 0 | Highest delisted demand. No live sibling on this topic. Needs roughly double length, grounded in its existing cash-cycle material and references. |
| omnichannel-retail-selling-wherever-customers-are | 47 | 19.64 | 1356 | Omnichannel, Customer Experience | 2 | Near standard length. A second delisted omnichannel article (omnichannel-retail-explained, 12 impressions, Tier C) covers the same topic; republish only this one. |
| retail-media-networks | 38 | 31.37 | 1358 | Advertising, Industry Insights | 0 | Near standard length. New tags Advertising and Industry Insights should be dropped or mapped to live categories. |
| fashion-retail-for-beginners | 31 | 42.58 | 815 | Fashion | 0 | Thin. Needs expansion to standard depth before republication. |
| inventory-accuracy-mistakes-to-avoid | 20 | 25.15 | 838 | Inventory | 0 | Thin, and a live sibling exists (inventory-accuracy-without-the-hype). Republishing this alongside the sibling risks cannibalisation; see below. |
| how-to-get-inventory-accuracy-right | 16 | 7.0 | 1345 | Inventory | 0 | Best position of any delisted URL (7.0). Near standard length. If only one inventory-accuracy URL is revived, this is the candidate, not the mistakes article. |

## Cannibalisation checks

- Inventory accuracy is a three-article cluster: one live article (inventory-accuracy-without-the-hype) plus two delisted ones in Tier B. Reviving both delisted URLs would put three pages after overlapping intent. Recommendation: revive at most one (how-to-get-inventory-accuracy-right, position 7.0 in the export) and leave inventory-accuracy-mistakes-to-avoid delisted, or leave both delisted if the live sibling already ranks for the same queries (check its current Search Console rows before deciding).
- Omnichannel is a two-article delisted pair (selling-wherever-customers-are in Tier B, explained in Tier C). Revive at most one.
- Shrinkage-metrics-that-matter (Tier A) shares only generic tokens (metrics, matter) with live articles; no topical sibling was found, so cannibalisation risk is low.

## Tier C: leave delisted

79 URLs share 215 impressions (average under 3 each). None of these justifies expansion and republication effort on current evidence. They remain archived on disk and their URLs keep redirecting to /articles, which is the intended behaviour for retired content. If a future Search Console export shows one of them gaining impressions, it can be re-triaged then.

## Recommended republication batch

Subject to approval, in order:

1. E-commerce vs brick-and-mortar (Tier A): standard fixes, drop the Unit Economics tag, republish. Two live articles already link to it, so the redirect debt clears on publication.
2. Shrinkage metrics that matter (Tier A): add the missing "In short" definition lead, standard title and meta check, republish.
3. Omnichannel retail selling wherever customers are (Tier B, near-standard length): light expansion, drop Omnichannel and Customer Experience tags or map them, republish. Leave the sibling omnichannel-retail-explained delisted.
4. Retail media networks (Tier B, near-standard length): light expansion, drop Advertising and Industry Insights tags or map them, republish.
5. How to get inventory accuracy right (Tier B, position 7.0): light expansion, drop the Inventory tag (map to Inventory Management or drop), republish. Leave inventory-accuracy-mistakes-to-avoid delisted.
6. Inventory financing for beginners (Tier B, highest delisted demand): full expansion from 888 words to standard depth, grounded in its existing cash-cycle sections and references, drop the Method tag, republish.
7. Fashion retail for beginners (Tier B): full expansion from 815 words, drop the Fashion tag or map it, republish.

Expected result, stated carefully: these seven URLs go from permanent redirect to indexable pages that already proved they can earn impressions next to live content. That restores the demand measured in the export; it does not guarantee the old positions return, because the competitive set and the rest of the site have changed since those impressions accrued.
