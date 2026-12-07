import { brands, defaultBrandId } from "@/config/brands";
import { href } from "@/lib/routes";

/**
 * Search engine and link preview data shared by every page.
 *
 * Site addresses: each brand's siteUrl in config/brands.js, set from
 * NEXT_PUBLIC_SITE_URL(_OFFENBACH|_RODGAU) when the domains are known (see
 * .env.example). Until then canonical links and preview images point to
 * localhost (offenbach.localhost and rodgau.localhost for the other two).
 */
export function siteUrlFor(brand) {
  return brand.siteUrl || `http://${brand.id === defaultBrandId ? "" : `${brand.id}.`}localhost:3000`;
}

/* Frankfurt's address: the admin area, robots.txt and the sitemap (TODO: one per domain). */
export const SITE_URL = siteUrlFor(brands[defaultBrandId]);

const ogLocales = { de: "de_DE", en: "en_US" };

/** Full address for a site path ("/ueber-uns" -> "https://…/ueber-uns"); Frankfurt's site unless a brand is given. */
export function absoluteUrl(path = "/", brand = brands[defaultBrandId]) {
  const base = siteUrlFor(brand);
  return path === "/" ? base : `${base}${path}`;
}

/** Home page of a company's site, in one language: the links between the three sites. */
export function homeUrlFor(brand, lang) {
  return absoluteUrl(href("home", lang), brand);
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
export async function pageMetadata({ route, rest = "", lang, title, description, image, type = "website", published, noindex = false }) {
  const de = href(route, "de", rest);
  const en = href(route, "en", rest);
  const url = lang === "en" ? en : de;
  const text = describe(description);
  const other = lang === "en" ? "de" : "en";
  // loaded here, not at the top: the sitemap uses this file and has no page brand to read
  const { getBrand } = await import("@/lib/brand");
  const siteName = (await getBrand()).companyName;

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
      siteName,
      title: title || siteName,
      ...(text ? { description: text } : {}),
      locale: ogLocales[lang],
      alternateLocale: [ogLocales[other]],
      images: [{ url: image || "/images/home/hero.png" }],
      ...(type === "article" && published ? { publishedTime: published } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title || siteName,
      ...(text ? { description: text } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
