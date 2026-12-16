import { NextResponse, type NextRequest } from "next/server";
import { demoPages, isKnownPath } from "@/lib/routes";

/*
 * 404 handling (PRD 5.3, 6.6.3; AC-L4).
 *
 * Each locale has its own root layout, and Cache Components sends the
 * prerendered shell before a request-time notFound() can run. So an
 * unknown path is caught here, before rendering, and rewritten to the
 * static 404 template in the language of the path. The URL in the address
 * bar does not change.
 *
 * Next serves a prerendered page with 200 even after a rewrite with a
 * status, so for document requests the template is fetched and returned
 * with a 404 status. Client router requests (rsc header) get the plain
 * rewrite, so in-app navigation still renders the template.
 *
 * Legacy redirects (/test-home/, /contact-us-copy/, /ota-yhteytta/,
 * ?lang=fi) are a build concern (PRD C.5) and are not handled here.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isKnownPath(pathname)) return NextResponse.next();
  const fi = pathname === "/fi" || pathname.startsWith("/fi/");
  const target = new URL(fi ? demoPages.notFound.fi : demoPages.notFound.en, request.url);
  if (request.headers.has("rsc")) return NextResponse.rewrite(target);
  const page = await fetch(target);
  const headers = new Headers(page.headers);
  headers.delete("content-encoding");
  headers.delete("content-length");
  return new NextResponse(page.body, { status: 404, headers });
}

export const config = {
  // Skip Next internals and any path with a file extension (robots.txt,
  // images, fonts).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
