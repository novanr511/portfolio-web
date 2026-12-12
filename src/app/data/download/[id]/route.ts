import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { getDataset } from "@/lib/data-library";

async function readDatasetBody(file: string): Promise<string> {
  'use cache';
  cacheLife('days');

  return readFile(path.join(process.cwd(), file), "utf8");
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dataset = await getDataset(id);
  if (!dataset) return new Response("Not found", { status: 404 });
  try {
    const body = await readDatasetBody(dataset.file);
    return new Response(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=" + dataset.id + ".csv",
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
