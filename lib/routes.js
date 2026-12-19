/**
 * Page routes in both languages.
 *
 * `slug` is the folder name under app/[site]/[lang]/ (English, used internally and
 * for the English URLs). `de` is the public German URL slug.
 *
 * To rename a German URL, change it here only: proxy.js and every link use
 * this table.
 *
 * NOTE: the German slugs are a proposal, they are not in the Figma file.
 */

export const routes = {
  home: { slug: "", de: "" },
  about: { slug: "about-us", de: "ueber-uns" },
  mission: { slug: "mission", de: "mission" },
  services: { slug: "services", de: "leistungen" },
  careForMyself: { slug: "care-for-myself", de: "pflege-fuer-mich" },
  careForLovedOne: { slug: "care-for-a-loved-one", de: "pflege-fuer-angehoerige" },
  locations: { slug: "locations", de: "standorte" },
  news: { slug: "news", de: "aktuelles" },
  resources: { slug: "resources", de: "ressourcen" }, // forms and downloads (not in Figma)
  contact: { slug: "contact", de: "kontakt" },
  careers: { slug: "careers", de: "karriere" },
  team: { slug: "team", de: "team" }, // design not in Figma yet
  careTakerRights: { slug: "care-taker-rights", de: "rechte-pflegepersonen" },
  careReceiverRights: { slug: "care-receiver-rights", de: "rechte-pflegebeduerftige" },

  // Footer pages (not in Figma)
  privacy: { slug: "privacy-policy", de: "datenschutz" },
  cookies: { slug: "cookie-policy", de: "cookie-richtlinie" },
  legalNotice: { slug: "legal-notice", de: "impressum" },
  accessibility: { slug: "accessibility-statement", de: "barrierefreiheit" },
  feedback: { slug: "feedback", de: "feedback" },
  sitemap: { slug: "site-map", de: "sitemap" },

  // Internal: component overview for design review
  designSystem: { slug: "design-system", de: "design-system" },
};

/** Public URL for a route key in a language, e.g. href("about", "de") -> "/ueber-uns". */
export function href(key, lang, rest = "") {
  const route = routes[key];
  if (!route) throw new Error(`Unknown route "${key}"`);
  const slug = lang === "en" ? route.slug : route.de;
  const base = lang === "en" ? "/en" : "";
  const path = [base, slug, rest].filter(Boolean).join("/").replace(/\/+/g, "/");
  return path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
}

/** German public first segment -> internal English folder name. */
const germanToInternal = Object.fromEntries(
  Object.values(routes).filter((r) => r.de).map((r) => [r.de, r.slug])
);

/** Internal English folder name -> German public slug. */
const internalToGerman = Object.fromEntries(
  Object.values(routes).filter((r) => r.slug).map((r) => [r.slug, r.de])
);

/** "/ueber-uns/team" -> "/about-us/team" (used by proxy.js). */
export function germanPathToInternal(pathname) {
  const [, first = "", ...rest] = pathname.split("/");
  const mapped = germanToInternal[first] ?? first;
  return "/" + [mapped, ...rest].filter((s) => s !== "").join("/");
}

/**
 * A German URL typed with the English slug ("/about-us") -> the German URL
 * ("/ueber-uns"), or null. proxy.js redirects these so each page has one address.
 */
export function englishSlugToGermanPath(pathname) {
  const [, first = "", ...rest] = pathname.split("/");
  if (!first || germanToInternal[first]) return null;
  const german = internalToGerman[first];
  if (!german || german === first) return null;
  return "/" + [german, ...rest].filter((s) => s !== "").join("/");
}

/**
 * Swap the current public path to the other language,
 * e.g. "/ueber-uns" <-> "/en/about-us". Used by the language switcher.
 */
export function switchLanguagePath(pathname, targetLang) {
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const parts = pathname.split("/").filter(Boolean);
  if (isEnglish) parts.shift();
  const [first = "", ...rest] = parts;

  if (targetLang === "en") {
    const internal = isEnglish ? first : germanToInternal[first] ?? first;
    return "/" + ["en", internal, ...rest].filter(Boolean).join("/");
  }
  const german = isEnglish ? internalToGerman[first] ?? first : first;
  const path = "/" + [german, ...rest].filter(Boolean).join("/");
  return path;
}
