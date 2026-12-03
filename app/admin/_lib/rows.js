import "server-only";
import { href } from "@/lib/routes";
import { shortDate } from "./lang";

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
    hrefDe: href(route, "de", item.slug),
    hrefEn: href(route, "en", item.slug),
  }));
}
