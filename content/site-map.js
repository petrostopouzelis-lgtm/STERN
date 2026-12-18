/**
 * Site map page text, German and English. Not in Figma (the footer links to the
 * page, but there is no design for it). The names of the pages come from the
 * pages themselves.
 */

const siteMap = {
  de: {
    metaTitle: "Site Map",
    title: "Site Map",
    text: "Alle Seiten auf einen Blick.",
    home: "Startseite",
    groups: {
      company: "Unternehmen",
      care: "Pflege finden",
      services: "Leistungen",
      news: "Ressourcen",
      careers: "Karriere",
      contact: "Kontakt und Standorte",
      legal: "Rechtliches und Feedback",
    },
    allNews: "Alle Beiträge",
    allJobs: "Alle Stellenangebote",
    site: "Pflege in {town}",
  },
  en: {
    metaTitle: "Site Map",
    title: "Site Map",
    text: "Every page at a glance.",
    home: "Home",
    groups: {
      company: "Company",
      care: "Finding Care",
      services: "Services",
      news: "Resources",
      careers: "Careers",
      contact: "Contact and Locations",
      legal: "Legal and Feedback",
    },
    allNews: "All posts",
    allJobs: "All job openings",
    site: "Care in {town}",
  },
};

export function getSiteMapContent(lang) {
  return siteMap[lang] || siteMap.de;
}
