import { NextResponse, type NextRequest } from "next/server";
import { VALID_CATEGORY_SLUGS } from "@/lib/category-slugs";

/**
 * The apex domain is canonical. `www` has a valid certificate but serving the
 * same pages on both hosts splits signals, so redirect it permanently.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host");

  if (host === "www.novandri.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "novandri.com";
    return NextResponse.redirect(url, 308);
  }

  // Unknown article categories redirect to the hub with a real 308. The
  // category route streams a shell under Cache Components, so a redirect or
  // notFound() thrown in the page still ships with a 200 status (soft-404).
  const categoryMatch = request.nextUrl.pathname.match(
    /^\/articles\/category\/([^/]+)\/?$/
  );
  if (categoryMatch && !VALID_CATEGORY_SLUGS.has(categoryMatch[1])) {
    const url = request.nextUrl.clone();
    url.pathname = "/articles";
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
