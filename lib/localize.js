import { href } from "@/lib/routes";
import { jobBodyText } from "@/lib/rich-text";

/**
 * Stored items (both languages in one item, see lib/store.js) -> one language,
 * as the pages show them. Hidden items are left out. No server code here: the
 * same functions work on the file store (Node) and on /api/content.php (static
 * build, components/LiveContent).
 */

const visible = (items) => items.filter((item) => !item.hidden);
const pick = ({ de, en }, lang) => (lang === "en" ? en : de);

/** { slug, image, author, date, title, excerpt, lead, body } */
export function localizePosts(items, lang) {
  return visible(items).map(({ de, en, ...meta }) => ({ ...meta, ...pick({ de, en }, lang) }));
}

/** { slug, image, author, date, title, excerpt, body (rich text), contact? } */
export function localizeJobs(items, lang) {
  const l = lang === "en" ? "en" : "de";
  return visible(items).map(({ de, en, contact, ...job }) => ({
    ...job,
    ...pick({ de, en }, l),
    body: jobBodyText(pick({ de, en }, l).body),
    contact: contact && {
      name: contact.name?.[l],
      company: contact.company?.[l],
      street: contact.street?.[l],
      city: contact.city,
      mobile: contact.mobile,
      email: contact.email,
    },
  }));
}

/** Everything open on the Careers page: the jobs, then the internships, each with its kind ("job" | "internship"). */
export function localizeOpenings({ jobs, internships }, lang) {
  return [
    ...localizeJobs(jobs, lang).map((job) => ({ ...job, kind: "job" })),
    ...localizeJobs(internships, lang).map((job) => ({ ...job, kind: "internship" })),
  ];
}

/** { slug, icon, image, title, excerpt, lead, body }; the icon has the name of the slug */
export function localizeCare(items, lang) {
  return visible(items).map(({ de, en, ...meta }) => ({ ...meta, icon: meta.slug, ...pick({ de, en }, lang) }));
}

/** The care services to link to: none while their pages are switched off (config/settings.js). */
export function localizeCareLinks({ care, servicePages }, lang) {
  return servicePages ? localizeCare(care, lang) : [];
}

/** Link groups of the "Other Posts" box. s: its text (content/sidebar.js); posts and care: in one language. */
export function sidebarGroups(s, posts, care, lang) {
  return [
    {
      title: s.news,
      links: posts.slice(0, 4).map((p) => ({ label: p.title, href: href("news", lang, p.slug) })),
    },
    {
      title: s.consultation,
      links: [
        { label: s.careReceiverRights, href: href("careReceiverRights", lang) },
        { label: s.careTakerRights, href: href("careTakerRights", lang) },
      ],
    },
    {
      title: s.care,
      links: care.map((p) => ({ label: p.title, href: href("services", lang, p.slug) })),
    },
  ].filter((group) => group.links.length > 0);
}
