# Pew Research Center: page-by-page site audit for novandri.com

Date inspected: 2026-12-13. Scope: live pages on pewresearch.org plus the current novandri.com structure from this repo. This document studies structure and patterns only. No Pew copy, images, logos, or font files are to be reused. Fonts named below are licensed commercial typefaces on their site; any adoption here should use libre equivalents.

## Global system (every page)

### Header
- Top utility strip on black: tagline at left (Numbers, Facts and Trends Shaping Your World) and utility links at right (Newsletters, Press, My Account, Donate, Contacted by Us?).
- Second row: Read our research on: followed by three trending topic links in blue, then the logo block (sunburst mark plus serif wordmark) at left and a prominent search box at right.
- Primary navigation in large spaced uppercase sans: Research Topics (dropdown), Publications, Our Methods, Short Reads, Tools and Datasets, Experts, About Us.
- The masthead is black with white type and repeats on every page type inspected.

### Footer
- Column headings in uppercase: About Us, Research Topics, Follow Us, plus a Privacy Notice item and legal links. Constant across home, topic, dataset, article, about, and search pages.

### Typography and color observed
- Display headlines: a serif face (Abril Text on Pew, Georgia fallback), used for the logo, hero headlines, and card headlines.
- Body and navigation: Franklin Gothic URW sans (Verdana fallback).
- Palette: near-black masthead and hero bands, white body pages, one blue used for inline topic links in the header.
- Eyebrow pattern on cards: content type in small caps, a divider, then the date, for example REPORT | DEC 9, 2026. Headlines under cards are serif.
- Imagery: photo-led cards with credited photos; chart cards use clean line charts with direct labels at line ends instead of legends where possible.

## Page types inspected

### 1. Homepage (/)
- Hero mosaic on black: one large center feature card with photo, plus flanking cards (chart card at left, photo card at right), each with type and date eyebrow and a serif finding headline.
- A newsletter signup module sits inside the hero flow.
- Below the fold, repeated rails by desk and format: Latest Publications, Most Popular, then headed sections per topic area (Politics and Policy, Features, News Habits and Media, and so on), each rail mixing reports, short reads, and features with photos and dates.
- Content-type labels (Report, Short Read) are visible on cards, so a reader can tell format before clicking.

### 2. Research Topics index (/topics/)
- A plain A to Z index: one H2 per letter, topics listed under each letter. No imagery, no cards.
- Purpose is findability for the full topic taxonomy behind the Research Topics dropdown.

### 3. Topic hub (/topic/economy-work/)
- H1 is the topic name, followed immediately by the newest items: one large featured item, then a grid of recent items with photos, dates, and headlines.
- A newsletter signup module interrupts the grid.
- A Refine your selection filter block sits at the foot of the listing.
- Items mix formats (short reads and longer reports) without separating them visually beyond the type label.

### 4. Datasets (/datasets/)
- H1 Datasets, then a plain list of dataset entries: long-running surveys (American Trends Panel waves) and named datasets with year ranges in the title.
- A Refine your selection filter block closes the page.
- No card imagery. The value is the structured listing itself: survey wave, year, and topic are scannable at a glance. Individual dataset pages are the download destination.

### 5. Short Reads index (/short-reads/)
- H1 Short Reads, a featured story with large headline, then a grid of recent short reads with photos and headlines, and a newsletter module inside the grid.
- The format promise is in the name: shorter, finding-led pieces, visually lighter than reports.

### 6. Short read detail (/short-reads/2026/12/03/...)
- URL pattern: /short-reads/YYYY/MM/DD/slug/. 
- H1 is the finding or question headline. Byline block shows an uppercase date, the author name in uppercase, and a one-line author role bio.
- Body uses charts with direct labels; the inspected page carried several chart figures after the lead photo.
- Below the article: Related rail, Topics tags, and a Most Popular rail, then the global footer. Related items are same-topic pieces, not generic recent posts.

### 7. Report detail (/politics/2026/10/08/...)
- URL pattern: /<desk>/YYYY/MM/DD/slug/, with a sibling methodology URL linked from the report.
- Structure: H1 finding headline, an H2 dek that states the key finding in one sentence, then sections with finding-first H3 headings.
- Every chart figure carries: a chart title, a unit line (percent who say...), a source line (Source: Survey of U.S. adults conducted Sept. 28-Oct. 4, 2026. PEW RESEARCH CENTER), and per-chart actions (Download data as .csv, Download Image, Share).
- A Report Materials box links the methodology page, questionnaire PDF, and topline PDF. A Table of Contents block is present.
- Related and Most Popular rails close the page. Newsletter signup modules recur inside the flow.
- The methodology sibling page is a first-class citizen, not a footnote: sampling, weighting, and field dates live there.

### 8. Our Methods hub (/our-methods/)
- H1 Our Methods with curated entry cards: key polling explainers, the National Public Opinion Reference Survey (NPORS), methods history pieces, Methods 101 videos, and a Decoded series.
- Dedicated sub-pages for U.S. Surveys and International Surveys, plus named methods teams with their own pages.
- A methods newsletter signup sits on the hub. Methods content is organized as a publication area of its own, equal in status to research topics.

### 9. About (/about/)
- Short page: H1 About Pew Research Center, then five blocks: Our mission, Our research, Our methods, Our people, Our funding.
- The meta description is one sentence: Pew Research Center is a nonpartisan fact tank that informs the public about the issues, attitudes and trends shaping the world.

### 10. Search (/search/?query=...)
- Minimal H1 Search page with the query carried in the URL. The header search box is the entry point from every page.

## What Pew does consistently well

1. Format honesty: every card and headline area labels the content type (Report, Short Read) and the date, so readers calibrate depth before clicking.
2. Finding-first headlines: headlines state the result (About 1 in 5...), not the topic. The dek repeats the single most important finding in one sentence.
3. Per-chart provenance: each chart repeats its source, field dates, and publisher, and offers the underlying CSV. Numbers never float without origin.
4. Methodology as a product: a full hub, per-report methodology pages, questionnaires, and toplines. Trust is built by linking, not by asserting.
5. Taxonomy discipline: desks in URLs, topics in navigation and tags, formats as labels. The same item is reachable by topic, by format, and by search.
6. Restraint: listings are mostly type, photo, and date. The design spends its budget on hierarchy and whitespace rather than decoration.

## Mapping to novandri.com today

### Already present and close to the Pew pattern
- Sourced data notes with frontmatter source, retrieval date, definitions, and caveats on every page.
- Data stories with country tables, definitions, caveats, cannot-answer and would-change sections, plus a How these sets were built method block on the stories index.
- Category/topic pages for articles and for the data-story archive, with editorial titles and intros.
- Open data library downloads for a small set of registered datasets, and CSV downloads on portfolio cases.
- Serif display headlines with sans body text, dark editorial header treatment, and byline/date on articles.

### Largest gaps, in order
1. Homepage is portfolio-led, not research-led. There is no featured-finding hero mosaic, no Latest or Most Popular rail, and no type-plus-date eyebrow system across cards.
2. No per-chart provenance layer. Story figures and note charts carry captions, but there is no standard chart source line plus per-chart CSV or image download action.
3. Methodology is scattered (About sections, story method block, per-note caveats) instead of one hub. There is no equivalent of Our Methods or per-report methodology siblings.
4. No A-to-Z topics index. Categories exist per section but there is no single index page.
5. Search is not prominent in the header, and there is no newsletter capture module anywhere. Only an RSS feed exists.
6. Archive cards for notes are text-only. Articles and stories now have thumbnails; data notes still rely on text cards in the archive.
7. No experts or people directory. The About page is single-author, which is honest for this site, but a methods-and-author page in the Pew sense does not exist yet.

## Blueprint for novandri.com (phased, URLs preserved)

### Phase 1: Card and homepage signals (no URL changes)
- Adopt a uniform card eyebrow on every surface: TYPE | DATE (Article, Data story, Data note, Case study), in small caps, above a serif headline.
- Rebuild the homepage hero as a research mosaic: one featured finding (photo or scene thumbnail), two flanking latest items, then Latest publications rail and a Most Popular rail driven by Search Console data, not scrolling lists.
- Add a persistent search box in the header on desktop.

### Phase 2: Report-grade detail template
- Add a one-sentence dek directly under every H1 on stories, notes, and long articles, stating the key finding.
- Standardize every chart block: title, unit line, Source line with publisher and field or release date, and actions for Download data as CSV (where a dataset is registered) and Download image, visible on hover or under the caption.
- Add a Materials box at the foot of long pieces linking: methodology anchor on the same page, dataset file, definitions, and caveats. This mirrors Report Materials without copying any asset.
- Keep the existing in-page figures exactly as they are. New scene thumbnails stay on cards and heroes only.

### Phase 3: Methods hub and topics index
- Build a methodology hub aggregating: how articles are sourced, how data notes are built, how data stories are joined, dataset downloads, and correction policy. Link it from the header where it fits the current navigation.
- Build an A-to-Z topics index page listing every article category and data-story domain, reusing the existing category titles and intros.
- Give the About page the five-block Pew shape, rewritten for a solo author: mission, research, methods, people (the author, honestly singular), and funding or independence note.

### Phase 4: Datasets hub polish
- Present the existing open data library with a refine-selection filter in the Pew datasets style (by topic and year), and give each registered dataset its own landing entry with method note and file history. The four newest notes already register datasets this way.

### Guardrails
- Preserve every existing slug and URL. Pew dated desk URLs are a pattern to learn from, not a reason to churn novandri.com URLs that are already indexed.
- Do not copy Pew assets, logos, photos, chart data, or licensed fonts. Use libre equivalents for the serif display and grotesque sans pairing.
- Keep the site standards that already exceed Pew in places: per-number traceability to a named source file, stated limits, and no causal claims from paired series.
- Keep performance rules already in place: self-hosted webp images served directly, static prerendering for index pages, and pruned deployments.
