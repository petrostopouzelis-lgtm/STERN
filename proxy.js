import { NextResponse } from "next/server";
import { englishSlugToGermanPath, germanPathToInternal, switchLanguagePath } from "./lib/routes";

/**
 * Language routing
 *  - /en/...      English, served as is (app/[lang]/... with lang = "en")
 *  - /admin/...   the admin area, served as is (no language)
 *  - /de/...      redirected to the German URL without "/de"
 *  - German URL with an English slug (/about-us): redirected to /ueber-uns
 *  - everything else is German: rewritten internally to /de/<internal slug>
 *
 * Later, this is also where the domain (Frankfurt / Offenbach / Rodgau)
 * can be read from the Host header and passed on to the app.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/") || pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.next();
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
  url.pathname = internal === "/" ? "/de" : `/de${internal}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, API routes and any file with an extension (images, icons, fonts).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
