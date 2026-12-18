import { brands, defaultBrandId } from "@/config/brands";
import { legal } from "@/config/legal";
import { href } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

/*
 * Sitemap entries: every public page in German and English, each with its other
 * language version. The team page has no design yet and is left out:
 * add its route key to PAGES (and to lib/site-map.js, the page for visitors)
 * when it is built.
 */

const PAGES = [
  "home",
  "about",
  "mission",
  "services",
  "careForMyself",
  "careForLovedOne",
  "careReceiverRights",
  "careTakerRights",
  "locations",
  "news",
  "resources",
  "contact",
  "careers",
  "sitemap",
  "feedback",
];

/* not before they are reviewed (config/legal.js); until then they are "noindex" */
const LEGAL_PAGES = ["privacy", "cookies", "legalNotice", "accessibility"];

/** One page or post in both languages. brand: whose address (Frankfurt's if left out). */
export function sitemapEntry(route, rest, extra = {}, brand) {
  const languages = { de: absoluteUrl(href(route, "de", rest), brand), en: absoluteUrl(href(route, "en", rest), brand) };
  return ["de", "en"].map((lang) => ({
    url: languages[lang],
    alternates: { languages },
    ...extra,
  }));
}

/** Every page that is not a post. */
export const sitemapPages = (brand = brands[defaultBrandId]) =>
  [...PAGES, ...(legal[brand.id].reviewed ? LEGAL_PAGES : [])].flatMap((route) => sitemapEntry(route, "", { priority: route === "home" ? 1 : 0.8 }, brand));

const xmlEscape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Entries -> sitemap.xml */
export function sitemapXml(entries) {
  const urls = entries.map(({ url, alternates, lastModified, priority }) =>
    [
      "<url>",
      `<loc>${xmlEscape(url)}</loc>`,
      ...Object.entries(alternates.languages).map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href)}" />`),
      ...(lastModified ? [`<lastmod>${lastModified}</lastmod>`] : []),
      `<priority>${priority}</priority>`,
      "</url>",
    ].join("\n")
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

/** Everything may be crawled except the internal design-system page and /admin. */
export const robotsTxt = (brand) => `User-Agent: *
Allow: /
Disallow: /design-system
Disallow: /en/design-system
Disallow: /admin

Sitemap: ${absoluteUrl("/sitemap.xml", brand)}
`;
