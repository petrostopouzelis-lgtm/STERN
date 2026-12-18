/**
 * Switches of the website, set in /admin (Node: data/settings.json, PHP: the
 * settings table). These values count until a switch is used for the first time.
 *
 *   servicePages: a page of its own for every care service (/leistungen/<slug>),
 *     linked from the Services page cards, the home page tiles, "Other Posts" and
 *     the site map. Off: no links to them, and their addresses show the 404 page.
 */
export const DEFAULT_SETTINGS = { servicePages: false };
