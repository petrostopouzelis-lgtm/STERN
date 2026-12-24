import { NextResponse } from "next/server";
import { englishSlugToGermanPath, germanPathToInternal, switchLanguagePath } from "./lib/routes";
import { brandIdForHost, brands } from "./config/brands";

/**
 * Company and language routing
 *
 * The domain picks the company (config/brands.js -> domains): every page is
 * rewritten internally to /<company>/<lang>/..., i.e. app/[site]/[lang]/...
 * The visitor never sees the company in the address.
 *
 *  - /favicon.ico  the company's own (Frankfurt's is app/favicon.ico)
 *  - /admin/...   the admin area, served as is (shared by all three sites)
 *  - /en/...      English: /<company>/en/...
 *  - /de/...      redirected to the German URL without "/de"
 *  - German URL with an English slug (/about-us): redirected to /ueber-uns
 *  - everything else is German: /<company>/de/<internal slug>
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
  }

  const site = brandIdForHost(request.headers.get("host"));

  if (pathname === "/favicon.ico") {
    const url = request.nextUrl.clone();
    url.pathname = `${brands[site].iconFolder}/favicon.ico`;
    return NextResponse.rewrite(url);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = `/${site}${pathname}`;
    return NextResponse.rewrite(url);
  }

  if (pathname === "/de" || pathname.startsWith("/de/")) {
    const url = request.nextUrl.clone();
    const englishLike = "/en" + pathname.slice(3);
    url.pathname = switchLanguagePath(englishLike, "de");
    return NextResponse.redirect(url, 308);
  }

  const german = englishSlugToGermanPath(pathname);
  if (german) {
    const url = request.nextUrl.clone();
    url.pathname = german;
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  const internal = germanPathToInternal(pathname);
  url.pathname = internal === "/" ? `/${site}/de` : `/${site}/de${internal}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, API routes and any file with an extension (images, icons, fonts),
  // except the favicon, which every company has its own of.
  matcher: ["/favicon.ico", "/((?!_next/|api/|.*\\..*).*)"],
};
