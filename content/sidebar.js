/**
 * "Other Posts" box next to news, job and care-rights posts (Figma component
 * "Frame 129"), German and English as in the Figma post pages. The service
 * labels are the sidebar's own (in German they differ from the Services page).
 */

import { href } from "@/lib/routes";
import { getPosts } from "@/content/news";

const sidebar = {
  de: {
    title: "Weitere Beiträge",
    news: "Aktuelles",
    consultation: "Beratung",
    careReceiverRights: "Rechte für Pflegebedürftige",
    careTakerRights: "Rechte für pflegende Angehörige",
    care: "Pflege",
    services: {
      treatmentCare: "Behandlungspflege",
      basicCare: "Grundpflege",
      homeCare: "Häusliche Pflege",
      domesticHelp: "Hauswirtschaftshilfe",
      preventativeCare: "Vorsorgepflege",
      additionalServices: "Zusätzliche Leistungen",
    },
  },
  en: {
    title: "Other Posts",
    news: "News",
    consultation: "Consultation",
    careReceiverRights: "Care Receiver Rights",
    careTakerRights: "Care Taker Rights",
    care: "Care",
    services: {
      treatmentCare: "Treatment Care",
      basicCare: "Basic Care",
      homeCare: "Home Care",
      domesticHelp: "Domestic Help",
      preventativeCare: "Preventative Care",
      additionalServices: "Additional Services",
    },
  },
};

export function getSidebarContent(lang) {
  return sidebar[lang] || sidebar.de;
}

/* Services in the "Care" group, linked to their card on the Services page */
const SERVICES = [
  ["treatmentCare", "treatment-care"],
  ["basicCare", "basic-care"],
  ["homeCare", "home-care"],
  ["domesticHelp", "domestic-help"],
  ["preventativeCare", "preventative-care"],
  ["additionalServices", "additional-services"],
];

/** Figma link groups: the 4 newest news posts, the two rights pages and the six services. */
export async function getSidebarGroups(lang) {
  const s = getSidebarContent(lang);
  const posts = await getPosts(lang);
  return [
    {
      title: s.news,
      links: posts
        .slice(0, 4)
        .map((p) => ({ label: p.title, href: href("news", lang, p.slug) })),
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
      links: SERVICES.map(([key, id]) => ({ label: s.services[key], href: `${href("services", lang)}#service-${id}` })),
    },
  ];
}
