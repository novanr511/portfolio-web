# Data Library Architecture

**Status:** proposed, owner approved direction on 2026-11-30
**Goal:** become an open, citable source of many datasets without becoming an article factory.

## Core distinction

A **dataset** is a structured source with rows, columns, units, and provenance. It can contain thousands or millions of observations.

A **data story** is a short narrative that answers one question about a dataset. It is written only when the question deserves explanation.

We aim for many datasets and a limited number of high quality stories. We do not create one near-identical page per data row.

## Principles

- All data is free. No paywall, no login, no gated download.
- Every dataset names a primary source with a deep URL and retrieval date.
- Every value keeps its unit, period, geography, and definition.
- Values are labelled REPORTED from source or DERIVED from a calculation.
- We do not copy charts, XLS files, or article prose from other publishers.
- A dataset can exist without a story. A story cannot exist without a dataset entry.
- No page is published only to increase page count.

## Registry

The canonical registry lives in data/registry as one JSON file per dataset.

Required fields:

- id: stable lowercase kebab case.
- title: plain English name.
- domain: macro, demography, labour, health, energy, markets, public finance, company, or other.
- source_title: name of the primary publisher.
- source_url: deep URL, never a homepage.
- retrieved_at: ISO date.
- license_note: what the source allows and what attribution is required.
- unit: unit of the main measure.
- frequency: daily, monthly, quarterly, annual, or survey year.
- geography: country, region, or global.
- period_start and period_end.
- columns: ordered list with name, type, unit, and definition.
- file: local path to the normalized CSV or JSON.
- checksum: SHA-256 of the local file.
- stories: list of story slugs that use this dataset.

Optional fields: revision_note, method_note, related_ids.

## Routes

- /data: catalog index with filters for domain, geography, source, frequency, and year.
- /data/[id]: canonical dataset page with description, table preview, column definitions, download links, provenance, changelog, and Dataset JSON-LD.
- /data-analytics: existing analytics work plus curated story cards.
- /data-analytics/notes/[slug]: existing data story pages.
- /data/stories: story hub when the story count justifies it.

Filter parameters do not create separate canonical pages. Only the base dataset route is canonical.

## File layout

```text
data/
  registry/
    bi-rate.json
    world-bank-poverty-idn.json
  datasets/
    bi-rate.csv
    world-bank-poverty-idn.csv
  checksums.json
scripts/
  fetch_datasets.py
  check_data_registry.mjs
  build_dataset_figures.py
src/app/data/
  page.tsx
  [id]/page.tsx
```

## Pipeline

1. Add or update a registry entry with a primary source URL.
2. Fetch the source with a normal User-Agent.
3. Normalize rows into a local CSV or JSON file.
4. Compute SHA-256 and write provenance fields.
5. Validate schema, duplicate ids, source status, unit, period, and checksum.
6. Build or refresh the canonical dataset page and table preview.
7. Add a story only if a writer and QA subagent pass the data-story gate.
8. Update sitemap, llms.txt, and llms-full.txt.

## SEO and GEO

- Dataset pages use Dataset JSON-LD with name, description, source, dateModified, distribution, and license note.
- Story pages keep Article JSON-LD and the existing SEO/GEO gate.
- One canonical URL per dataset. Filter states use query parameters and noindex on parameter variants if needed.
- Table previews are server rendered and readable without JavaScript.
- Downloads are direct files with stable names.
- No page promises ranking, traffic, conversion, or AI citation.

## Scale limits

- Phase 1: 5 datasets, one catalog page, no new stories.
- Phase 2: 100 datasets with automated fetch and checksum validation.
- Phase 3: 1,000 datasets with monthly incremental refresh.
- Stories stay at 10 per batch and 10 to 20 per month unless the owner changes the cadence.
- Current story target: 300 data stories across 30 batches. The first 20 batches are complete; batches 21 to 30 apply the Value Editor and anti-template gates from drafting.

At 1,000 datasets, breadth comes from structured pages, not from 1,000 essays. At any scale, a source that cannot be fetched or explained is skipped.

## Multi-category notes

- A data note has one primary domain and may list several categories in its domains field.
- A category archive includes every note whose domains contains that category.
- Overlap is used only when the same primary-source series genuinely supports more than one reading; it is not used to inflate counts.
- The note route discovers batch manifests automatically, so new batches do not need manual route registration.

## Archive UX

The archive route /data-analytics/data-story has no pagination.

- Every entry stays on one canonical page.
- Entries are grouped by topic with jump links and anchors.
- Group headings state the entry count.
- Sorting, if added, is client-side only. Do not create URL parameter variants for sort state.
- Every category also has a child archive page at /data-analytics/data-story/[category]. It contains only the data notes in that category.
- Category archives use a stable seeded shuffle: the order is randomized but identical between renders. No pagination.
- Category archives are scoped to /data-analytics/data-story only. The /articles archive is not part of this structure.
- If the archive grows beyond 500 entries, split it into topic hubs instead of adding pagination.

## Acceptance gates

- node scripts/check-data-registry.mjs passes.
- Every source URL returns HTTP 200 at fetch time.
- No duplicate id, no missing unit, no missing period, no missing checksum.
- Every dataset page has a downloadable file and a source link.
- Story pages still pass data QA, graphic QA, and SEO/GEO QA.

## What we are explicitly not building

- One page per row of a dataset.
- Bulk rewritten pages from a single template.
- Scraped or redistributed paywalled data.
- Claimed first-hand collection of data collected by another organization.
- A target measured in hundreds of thousands of articles.
