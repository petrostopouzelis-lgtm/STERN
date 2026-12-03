/**
 * "Other Posts" box next to news, job and care-rights posts (Figma component
 * "Frame 129"), German and English as in the Figma post pages. The service
 * labels are the sidebar's own (in German they differ from the Services page).
 */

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
