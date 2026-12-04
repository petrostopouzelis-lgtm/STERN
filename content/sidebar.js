/**
 * "Other Posts" box next to news, job and care service posts (Figma component
 * "Frame 129"), German and English as in the Figma post pages. The "Care"
 * group lists the six care service posts under their own titles (edited in
 * /admin, the same titles as the cards on the Services page).
 */

import { href } from "@/lib/routes";
import { getPosts } from "@/content/news";
import { getCarePosts } from "@/content/care-posts";

const sidebar = {
  de: {
    title: "Weitere Beiträge",
    news: "Aktuelles",
    consultation: "Beratung",
    careReceiverRights: "Rechte für Pflegebedürftige",
    careTakerRights: "Rechte für pflegende Angehörige",
    care: "Pflege",
  },
  en: {
    title: "Other Posts",
    news: "News",
    consultation: "Consultation",
    careReceiverRights: "Care Receiver Rights",
    careTakerRights: "Care Taker Rights",
    care: "Care",
  },
};

export function getSidebarContent(lang) {
  return sidebar[lang] || sidebar.de;
}

/** Figma link groups: the 4 newest news posts, the two rights pages and the six care service posts. */
export async function getSidebarGroups(lang) {
  const s = getSidebarContent(lang);
  const [posts, care] = await Promise.all([getPosts(lang), getCarePosts(lang)]);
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
  ];
}
