import { cacheLife } from "next/cache";
import { getStory } from "@/lib/data-stories";

function csvEscape(value: string | number | null | undefined): string {
  const text = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

async function buildStoryCsv(slug: string): Promise<string | null> {
  'use cache';
  cacheLife('days');

  const story = getStory(slug);
  if (!story) return null;

  const header = [
    "country",
    "note_url",
    "unit",
    "first_label",
    "first_value",
    "last_label",
    "last_value",
    "peak_label",
    "peak_value",
    "trough_label",
    "trough_value",
    "change",
    "change_pct",
    "drop_from_peak",
    "observations",
    "pair_first_label",
    "pair_first_value",
    "pair_last_label",
    "pair_last_value",
    "pair_slug",
    "pair_unit",
  ];
  const lines = [header.join(",")];
  for (const row of story.data.rows) {
    lines.push(
      [
        row.region,
        `/data-analytics/notes/${row.slug}`,
        row.unit,
        row.first.label,
        row.first.value,
        row.last.label,
        row.last.value,
        row.peak.label,
        row.peak.value,
        row.trough.label,
        row.trough.value,
        row.change,
        row.pct ?? "",
        row.dropFromPeak,
        row.points,
        row.pairFirst?.label ?? "",
        row.pairFirst?.value ?? "",
        row.pairLast?.label ?? "",
        row.pairLast?.value ?? "",
        row.pairSlug ?? "",
        row.pairUnit ?? "",
      ]
        .map(csvEscape)
        .join(",")
    );
  }
  return lines.join("\n") + "\n";
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const csv = await buildStoryCsv(slug);
  if (!csv) return new Response("Not found", { status: 404 });
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.csv"`,
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
