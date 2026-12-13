import { getSearchIndex } from "@/lib/search-index";

export async function GET() {
  const index = await getSearchIndex();
  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
