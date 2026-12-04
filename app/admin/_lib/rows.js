import "server-only";
import { href } from "@/lib/routes";
import { shortDate } from "./lang";

/* admin pages of each collection (edit form: <base>/<slug>) */
const ADMIN = { news: "/admin/news", careers: "/admin/careers" };

/* Store items as table rows (plain data for the Client Component). */
export function toRows(items, route, lang) {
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
    editHref: `${ADMIN[route]}/${item.slug}`,
  }));
}
