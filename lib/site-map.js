import { href } from "@/lib/routes";

/** Posts and jobs listed at most; the first link of their group leads to the full list. */
const NEWEST = 8;

/**
 * Link groups of the site map page: [{ id, title, links: [{ label, href, children? }], wide? }]
 * (wide: a box across the page, its links side by side).
 *   labels: the pages' names (app/[site]/[lang]/site-map/page.js)
 *   sites: the other two companies, [{ label, href }]
 *   news, jobs, care: in one language (lib/localize.js)
 * No server code here: the static build calls it in the browser.
 *
 * The team page does not exist yet and is left out: add it here and to PAGES in lib/sitemap.js when it is built.
 */
export function siteMapGroups({ labels, sites, news, jobs, care, lang }) {
  const page = (key) => ({ label: labels[key], href: href(key, lang) });
  const list = (key, items) => ({
    ...page(key),
    children: items.map((item) => ({ label: item.title, href: href(key, lang, item.slug) })),
  });

  return [
    { id: "company", title: labels.groups.company, links: [page("home"), page("about"), page("mission")] },
    {
      id: "care",
      title: labels.groups.care,
      links: [page("careForMyself"), page("careForLovedOne"), page("careReceiverRights"), page("careTakerRights")],
    },
    { id: "services", title: labels.groups.services, links: [list("services", care)] },
    { id: "news", title: labels.groups.news, links: [list("news", news.slice(0, NEWEST)), page("resources")] },
    { id: "careers", title: labels.groups.careers, links: [list("careers", jobs.slice(0, NEWEST))] },
    { id: "contact", title: labels.groups.contact, links: [page("contact"), { ...page("locations"), children: sites }] },
    {
      id: "legal",
      title: labels.groups.legal,
      wide: true,
      links: [page("privacy"), page("cookies"), page("legalNotice"), page("accessibility"), page("feedback")],
    },
  ];
}
