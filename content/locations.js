/**
 * Locations page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Locations Page - Standard PC).
 *
 * Figma has "i am in Rodgau" in lower case; written here as "I am in Rodgau"
 * to match the Offenbach card (see README).
 */

const locations = {
  de: {
    metaTitle: "Standorte und Partner",
    intro: {
      eyebrow: "Unsere Standorte und Partner",
      title: "Lokale Pflege, ein verlässliches Netzwerk",
      text: "Wir sind ein Netzwerk mit gemeinsamen Ansprüchen an Zuverlässigkeit, Dokumentation und respektvolle häusliche Pflege. Ganz gleich, ob Sie Unterstützung in Frankfurt, Offenbach oder Rodgau suchen – bei uns finden Sie klare Kontaktwege, verständliche Leistungsbeschreibungen und Hilfe bei der Regelung von Ansprüchen und Formalitäten.",
    },
    // one card per partner site: each domain shows the other two
    partners: {
      // not in Figma (the Frankfurt site has no Frankfurt card): written like the other two, TODO confirm
      frankfurt: {
        title: "Ich bin in Frankfurt",
        text: "Lokales Team für häusliche Pflege, Beratung und Alltagsunterstützung in Frankfurt am Main und Umgebung.",
        button: "Pflege in Frankfurt starten",
      },
      offenbach: {
        title: "Ich bin in Offenbach",
        text: "Lokales Team für häusliche Krankenpflege und Alltagsunterstützung in Offenbach und angrenzenden Bezirken.",
        button: "Pflege in Offenbach starten",
      },
      rodgau: {
        title: "Ich bin in Rodgau",
        text: "Lokales Team für Altenpflege und Hauswirtschaftshilfe in Rodgau und Umgebung.",
        button: "Pflege in Rodgau starten",
      },
    },
    banner: {
      title: "Pflege ist lokal. Unterstützung ist nah.",
      text: "Suchen Sie Unterstützung in Frankfurt? Buchen Sie eine kostenlose Beratung. Wir besprechen Ihre Bedürfnisse und zeigen Ihnen die Möglichkeiten verständlich auf.",
      button: "Beratung buchen",
    },
  },

  en: {
    metaTitle: "Locations and Partners",
    intro: {
      eyebrow: "Our Locations and Partners",
      title: "Local care, one trusted network",
      text: "We’re one network with shared expectations for reliability, documentation, and respectful in-home care. Whether you start in Frankfurt, Offenbach, or Rodgau, you’ll find clear contact routes, plain language service descriptions, and help navigating benefits and paperwork.",
    },
    partners: {
      frankfurt: {
        title: "I am in Frankfurt",
        text: "Local team for in-home care, advice and daily living support in Frankfurt am Main and the surrounding area.",
        button: "Begin care in Frankfurt",
      },
      offenbach: {
        title: "I am in Offenbach",
        text: "Local team for in-home nursing and daily living support in Offenbach and nearby districts.",
        button: "Begin care in Offenbach",
      },
      rodgau: {
        title: "I am in Rodgau",
        text: "Local team for nursing care and household support in Rodgau and surrounding areas.",
        button: "Begin care in Rodgau",
      },
    },
    banner: {
      title: "Care is local. Support is here.",
      text: "Are you looking for care in Frankfurt? Book a free consultation. We’ll review needs and outline options in plain language.",
      button: "Book Consultation",
    },
  },
};

export function getLocationsContent(lang) {
  return locations[lang] || locations.de;
}
