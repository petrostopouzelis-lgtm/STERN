/**
 * Languages
 *
 * German is the main language and lives at the root ("/").
 * English lives under "/en".
 *
 * Internally every page sits under app/[site]/[lang]/..., so German pages are
 * app/de/... routes. proxy.js rewrites "/" URLs to "/de/..." behind the
 * scenes, so visitors never see "/de" in the address bar.
 */

export const locales = ["de", "en"];
export const defaultLocale = "de";

export function hasLocale(value) {
  return locales.includes(value);
}
