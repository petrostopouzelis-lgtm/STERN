import "server-only";
import { href } from "@/lib/routes";
import { shortDate } from "./lang";

/* admin pages of each collection (edit form: <base>/<slug>) */
const ADMIN = { news: "/admin/news", careers: "/admin/careers" };

/* Store items as table rows (plain data for the Client Component).
   route: where they are on the site; admin: their admin page, if it is another one (internships) */
export function toRows(items, route, lang, admin = ADMIN[route]) {
  return items.map((item) => ({
    slug: item.slug,
    image: item.image,
    title: item.de.title,
    titleEn: item.en.title,
    author: item.author || "",
    date: shortDate(item.date, lang),
    dateIso: item.date,
    mock: Boolean(item.mock),
    hidden: Boolean(item.hidden),
    hrefDe: href(route, "de", item.slug),
    hrefEn: href(route, "en", item.slug),
    editHref: `${admin}/${item.slug}`,
  }));
}
