import { brands, defaultBrandId } from "@/config/brands";
import { href } from "@/lib/routes";

/**
 * Search engine and link preview data shared by every page.
 *
 * SITE_URL: the public address of the site, without a trailing slash. Set
 * NEXT_PUBLIC_SITE_URL when the domain is known (see .env.example); until then
 * canonical links, the sitemap and preview images point to localhost.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

const brand = brands[defaultBrandId];
export const SITE_NAME = brand.companyName;

const ogLocales = { de: "de_DE", en: "en_US" };

/** Full address for a site path ("/ueber-uns" -> "https://…/ueber-uns"). */
export function absoluteUrl(path = "/") {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * Page text -> meta description: whole sentences up to ~160 characters,
 * otherwise cut at a word with "…". Arrays (text split into lines) are joined.
 */
export function describe(text, max = 160) {
  if (!text) return undefined;
  const full = (Array.isArray(text) ? text.join(" ") : text).replace(/\s+/g, " ").trim();
  if (full.length <= max) return full;
  const sentences = full.match(/[^.!?]+[.!?]+(\s|$)/g) || [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = full.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:–—-]+$/, "")}…`;
}

/**
 * Metadata for one page in one language: title, description, canonical URL,
 * the German / English versions (hreflang) and the link preview (Open Graph).
 *
 *   pageMetadata({ route: "about", lang, title, description, image })
 *   pageMetadata({ route: "news", rest: post.slug, lang, …, type: "article", published: post.date })
 *
 * route and rest are the same as for href() in lib/routes.js.
 */
export function pageMetadata({ route, rest = "", lang, title, description, image, type = "website", published, noindex = false }) {
  const de = href(route, "de", rest);
  const en = href(route, "en", rest);
  const url = lang === "en" ? en : de;
  const text = describe(description);
  const other = lang === "en" ? "de" : "en";

  return {
    ...(title ? { title } : {}),
    ...(text ? { description: text } : {}),
    alternates: {
      canonical: url,
      languages: { de, en, "x-default": de },
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: title || SITE_NAME,
      ...(text ? { description: text } : {}),
      locale: ogLocales[lang],
      alternateLocale: [ogLocales[other]],
      images: [{ url: image || "/images/home/hero.png" }],
      ...(type === "article" && published ? { publishedTime: published } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title || SITE_NAME,
      ...(text ? { description: text } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
