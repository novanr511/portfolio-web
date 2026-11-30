import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Reveal } from "@/components/reveal";
import { getDataset, getDatasets, readDatasetRows } from "@/lib/data-library";
import { site } from "@/lib/site";

export const instant = false;

export async function generateStaticParams() {
  const datasets = await getDatasets();
  return datasets.map((dataset) => ({ id: dataset.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const dataset = await getDataset(id);
  if (!dataset) return {};
  const description = dataset.title + " from " + dataset.source_title + ". Unit: " + dataset.unit + ". Period: " + dataset.period_start + " to " + dataset.period_end + ".";
  return {
    title: dataset.title,
    description: description.slice(0, 180),
    alternates: { canonical: "/data/" + dataset.id },
    openGraph: {
      siteName: site.name,
      title: dataset.title + ": Rachmadwipa Novandri",
      description: description.slice(0, 180),
      url: site.url + "/data/" + dataset.id,
    },
    twitter: {
      card: "summary_large_image",
      title: dataset.title + ": Rachmadwipa Novandri",
      description: description.slice(0, 180),
    },
  };
}

export default async function DatasetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dataset = await getDataset(id);
  if (!dataset) notFound();
  const rows = await readDatasetRows(dataset, 12);
  const totalRows = (await readDatasetRows(dataset)).length - 1;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": site.url + "/data/" + dataset.id + "#dataset",
    name: dataset.title,
    description: dataset.method_note,
    url: site.url + "/data/" + dataset.id,
    dateModified: dataset.retrieved_at,
    creator: { "@type": "Person", name: site.author.penName, url: site.url },
    license: dataset.license_note,
    distribution: {
      "@type": "DataDownload",
      contentUrl: site.url + "/data/download/" + dataset.id,
      encoding: "text/csv",
    },
    variableMeasured: dataset.columns.map((column) => ({
      "@type": "PropertyValue",
      name: column.name,
      unitText: column.unit,
      description: column.definition,
    })),
  };

  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-14 sm:pt-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Link
          href="/data"
          className="inline-flex min-h-11 items-center text-[13.5px] font-medium text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden>←</span> All datasets
        </Link>
        <header className="mt-9">
          <p className="page-eyebrow">{dataset.domain}</p>
          <h1 className="page-title mt-3 text-[30px] sm:text-[40px]">{dataset.title}</h1>
          <p className="page-subtitle mt-4 text-[16px]">{dataset.method_note}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-[13px] font-medium text-accent">
            <a href={"/data/download/" + dataset.id}>Download CSV</a>
            <a href={dataset.source_url} target="_blank" rel="noopener noreferrer">Primary source</a>
          </div>
        </header>

        <section className="mt-10" aria-label="Dataset metadata">
          <h2 className="text-[18px] font-semibold text-foreground">Dataset details</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-[12px] text-muted">Source</dt><dd className="mt-1 text-[14px]">{dataset.source_title}</dd></div>
            <div><dt className="text-[12px] text-muted">Retrieved</dt><dd className="mt-1 text-[14px]">{dataset.retrieved_at}</dd></div>
            <div><dt className="text-[12px] text-muted">Unit</dt><dd className="mt-1 text-[14px]">{dataset.unit}</dd></div>
            <div><dt className="text-[12px] text-muted">Frequency</dt><dd className="mt-1 text-[14px]">{dataset.frequency}</dd></div>
            <div><dt className="text-[12px] text-muted">Geography</dt><dd className="mt-1 text-[14px]">{dataset.geography}</dd></div>
            <div><dt className="text-[12px] text-muted">Period</dt><dd className="mt-1 text-[14px]">{dataset.period_start} to {dataset.period_end}</dd></div>
          </dl>
        </section>

        <section className="mt-12" aria-label="Dataset preview">
          <h2 className="text-[18px] font-semibold text-foreground">Preview</h2>
          <p className="mt-2 text-[13px] text-muted">{totalRows} observations. Showing the first {rows.length - 1}.</p>
          <div className="table-scroll mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-[13px]">
              <thead><tr><th className="p-3">Period</th><th className="p-3">Value</th></tr></thead>
              <tbody>
                {rows.slice(1).map((row) => (
                  <tr key={row[0]} className="border-t border-border"><td className="p-3">{row[0]}</td><td className="p-3">{row[1]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12" aria-label="Data notes">
          <h2 className="text-[18px] font-semibold text-foreground">Data notes using this dataset</h2>
          <ul className="mt-4 space-y-2">
            {dataset.stories.map((slug) => (
              <li key={slug} className="text-[14px] text-accent">
                <Link href={"/data-analytics/notes/" + slug}>{slug.replace(/-/g, " ")}</Link>
              </li>
            ))}
          </ul>
        </section>

        <Reveal>
          <p className="mt-12 text-[12.5px] leading-relaxed text-muted">
            {dataset.license_note} {dataset.revision_note}
          </p>
        </Reveal>
      </div>
    </ViewTransition>
  );
}
