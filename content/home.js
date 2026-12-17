/**
 * Home page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Landing Page - Standard PC).
 *
 * Button labels are written as typed in Figma. Figma shows them in Title Case
 * through a text-transform; the site doesn't, because that breaks German.
 * Corrections to the Figma text are marked "Figma:".
 */

const home = {
  de: {
    metaTitle: null, // uses the company name (layout default)
    hero: {
      title: ["Weil jeder Mensch einzigartig ist. Pflege, die Werte respektiert."],
      text: "Ob Sie sofortige Unterstützung benötigen oder vorausschauend planen: Wir bieten einfühlsame häusliche Pflege, die exakt auf Ihre Bedürfnisse zugeschnitten ist. Von kassenfinanzierten Leistungen bis hin zu erstklassigen privaten Pflegeoptionen.",
      button: "Unsere Mission",
    },
    locations: {
      title: "Unsere Standorte im Großraum Frankfurt",
      text: "Wir sind stolz darauf, Frankfurt unsere Heimat zu nennen – mit zuverlässigen Partnern in Offenbach und Rodgau. Egal, wo Sie sich im Raum Frankfurt befinden: Sie können sich darauf verlassen, dass unser Team Sie direkt vor Ort unterstützt.",
      // one button per partner site: each domain shows the other two
      careIn: {
        frankfurt: "Ich suche Pflege in Frankfurt", // not in Figma (the Frankfurt site doesn't link to itself)
        offenbach: "Ich suche Pflege in Offenbach",
        rodgau: "Ich suche Pflege in Rodgau",
      },
    },
    journey: {
      banner: "Ihr Weg in der Pflege verdient die richtige Unterstützung, von Tag eins an.",
      lead: "Ob Sie selbst Pflege erhalten oder einen Angehörigen pflegen: Wir begleiten Sie mit Klarheit und Mitgefühl durch den gesamten Prozess.",
      text: "Wir sind an Ihrer Seite, um Ihnen zu helfen, Ihre Rechte zu verstehen, Ihnen zustehende Leistungen zu ermitteln und genau die Pflegeangebote zu finden, die zu Ihren Bedürfnissen passen.",
      myselfButton: "Ich suche Pflege für mich selbst",
      lovedOneButton: "Ich suche Pflege für einen Angehörigen",
    },
    languages: {
      title: "Sprachen & kulturelle Kompetenz",
      text: "Pflege funktioniert am besten, wenn man sich verstanden fühlt. Neben Deutsch spricht unser mehrsprachiges Team über 12 Sprachen. Das ermöglicht Gespräche in Ihrer Muttersprache und eine kultursensible Unterstützung.",
    },
    services: {
      title: "Pflege, wie für Sie gemacht",
      text: "Von der Basisunterstützung bis hin zu spezialisierten Behandlungen – unsere häuslichen Pflegedienste sind darauf ausgerichtet, jedem Bedarf gerecht zu werden. Ob tägliche Alltagshilfe oder Vorsorgepflege: Wir sind hier, um das Leben sicherer, einfacher und angenehmer zu machen.",
      tiles: {
        // \u00AD = soft hyphen: possible break points (shown as "-" only when used);
        // the browser takes the last one that fits the tile
        treatmentCare: "Behand\u00ADlungs\u00ADpflege",
        basicCare: "Grund\u00ADpflege",
        homeCare: "Häusliche Pflege",
        domesticHelp: "Haus\u00ADwirt\u00ADschafts\u00ADhilfe",
        preventativeCare: "Vorsorge\u00ADpflege",
        homeAdaptation: "Wohn\u00ADraum\u00ADanpassung",
        additionalServices: "Zusätz\u00ADliche Leistungen", // Figma: "Zusätzliche Leistungenv" (typo)
      },
    },
    cta: {
      consultation: {
        text: "Sprechen Sie mit einer Fachkraft und entdecken Sie die besten Pflegeoptionen für Sie.",
        button: "Beratung buchen",
      },
      news: {
        text: "Bleiben Sie mit aktuellen Updates und Mitteilungen auf dem Laufenden.",
        button: "Aktuelles lesen",
      },
      services: {
        text: "Entdecken Sie unser gesamtes Angebot an Pflege und Unterstützung.",
        button: "Leistungen ansehen",
      },
    },
  },

  en: {
    metaTitle: null,
    hero: {
      title: ["Because every person is unique.", "Care that respects values."],
      text: "Whether you need immediate support or are planning ahead, we provide compassionate home care tailored to your needs. From insurance-covered services to premium private care options.",
      button: "Our Mission",
    },
    locations: {
      title: "Our Locations in Broader Frankfurt",
      text: "We’re proud to call Frankfurt our home base, with trusted partners in Offenbach and Rodgau. No matter where you are around Frankfurt, you can count on our team to support you close to home.",
      careIn: {
        frankfurt: "I am looking for care in Frankfurt", // not in Figma
        offenbach: "I am looking for care in Offenbach",
        rodgau: "I am looking for care in Rodgau",
      },
    },
    journey: {
      banner: "Your care journey deserves the right support, from day one.",
      lead: "Whether you're receiving care or providing it, we’ll guide you through the process with clarity and compassion.",
      text: "We’re here to help you understand your rights, identify the benefits you’re eligible for, and find the care services that match your needs.",
      myselfButton: "I’m Looking For Care For Myself",
      lovedOneButton: "I’m Looking For Care For a Loved One",
    },
    languages: {
      title: "Languages & cultural competence",
      text: "Care works best when people feel understood. Alongside German, our multilingual team speaks 12+ languages, enabling conversations in your mother tongue and culturally sensitive support.",
    },
    services: {
      title: "Care Made for You",
      text: "From basic support to specialized treatments, our home care services are designed to meet every need. Whether it’s daily assistance or preventive care, we’re here to make life safer, easier, and more comfortable.",
      tiles: {
        treatmentCare: "Treatment Care",
        basicCare: "Basic Care",
        homeCare: "Home Care",
        domesticHelp: "Domestic Help",
        preventativeCare: "Preven\u00ADtative Care", // soft hyphen, as in the German tiles
        homeAdaptation: "Home adaptation",
        additionalServices: "Additional Services",
      },
    },
    cta: {
      consultation: {
        text: "Talk to a specialist and explore the best care options for you.",
        button: "Book Consultation",
      },
      news: {
        text: "Stay informed with the latest updates and announcements.",
        button: "Read Our News",
      },
      services: {
        text: "Discover our full range of care and support.",
        button: "View Our Services",
      },
    },
  },
};

/**
 * "We speak …" lines, the same in both languages. Each has its language code
 * so screen readers pronounce it correctly.
 */
export const spokenLanguages = [
  { lang: "de", text: "Wir sprechen Deutsch" },
  { lang: "en", text: "We speak English" },
  { lang: "uk", text: "Ми розмовляємо українською мовою" },
  { lang: "tr", text: "Türkçe konuşuyoruz" },
  { lang: "ru", text: "Мы говорим по-русски" },
  { lang: "he", text: "אנו מדברים בעברית", dir: "rtl" },
  { lang: "ro", text: "Vorbim limba română" },
  { lang: "sr", text: "Mi govorimo srpski" },
];

export function getHomeContent(lang) {
  return home[lang];
}
