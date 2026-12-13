import { NextResponse, type NextRequest } from "next/server";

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

  return NextResponse.next();
}

export const config = {
  // Only page-like requests need the www-to-apex redirect. Static assets and
  // file downloads skip middleware entirely so they cost no edge CPU:
  // public folders, API routes, and any path ending in a file extension
  // (webp, txt, xml, csv, pdf, fonts, and similar) are excluded.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|images/|downloads/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|txt|xml|csv|xlsx|pdf|json|woff|woff2|ttf|eot|map|css|js|mp4|webm)$).*)",
  ],
};
