import { readFile } from "node:fs/promises";
import path from "node:path";
import { getDataset } from "@/lib/data-library";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dataset = await getDataset(id);
  if (!dataset) return new Response("Not found", { status: 404 });
  try {
    const body = await readFile(path.join(process.cwd(), dataset.file));
    return new Response(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=" + dataset.id + ".csv",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
