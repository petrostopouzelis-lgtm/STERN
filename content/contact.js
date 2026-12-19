/**
 * Contact page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Contact Us Page - Standard PC) and the
 * mobile frame. Address, phone and email numbers come from config/brands.js.
 */

const contact = {
  de: {
    metaTitle: "Kontakt",
    intro: {
      eyebrow: "Kontakt",
      title: "Wir sind für Sie da – jederzeit.",
      text: "Egal, ob Sie dringende Unterstützung benötigen, eine Beratung buchen möchten oder einfach eine Frage haben – unser Team ist bereit, Ihnen zuzuhören und Sie zu unterstützen.",
      emergency: "24/7 Notrufnummer:",
    },
    labels: { email: "E-Mail:", phone: "Telefon:", fax: "Telefax:", mobile: "Mobil:" },
    form: {
      title: "Senden Sie uns eine Nachricht",
      text: "Schreiben Sie lieber, anstatt anzurufen? Füllen Sie das folgende Formular aus und wir melden uns innerhalb eines Werktages bei Ihnen zurück.",
      name: "Ihr Name",
      firstName: "Vorname",
      lastName: "Nachname",
      email: "Ihre E-Mail-Adresse",
      emailPlaceholder: "E-Mail-Adresse",
      message: "Ihre Nachricht",
      messagePlaceholder: "Ihre Nachricht",
      privacy: "Wir verwenden Ihre Daten ausschließlich zur Beantwortung Ihrer Anfrage. ",
      privacyMore: "Erfahren Sie mehr in unserer ",
      // Figma: one line in German, two lines in English
      privacyBreak: false,
      privacyLink: "Datenschutzerklärung",
      submit: "Nachricht senden",
    },
    cards: {
      careers: {
        title: "Karriere bei {company}",
        text: "Werden Sie Teil eines herzlichen, gut koordinierten Teams, in dem Ihre Arbeit den Alltag von Menschen spürbar erleichtert.",
        button: "Stellenangebote ansehen",
      },
      locations: {
        title: "Unsere Standorte und Partner",
        text: "{company} ist in {town} aktiv, mit zuverlässigen Partnern in {partner1} und {partner2}. Erfahren Sie mehr über unser Einzugsgebiet und die Organisationen, mit denen wir zusammenarbeiten.",
        button: "Standorte und Partner ansehen",
        // No German mobile frame: the full label is used on phones too (see README)
        buttonShort: null,
      },
    },
  },
  en: {
    metaTitle: "Contact Us",
    intro: {
      eyebrow: "Contact Us",
      title: "We’re here to help – anytime.",
      text: "Whether you need urgent support, want to book a consultation, or simply have a question, our team is ready to listen and guide you.",
      emergency: "24/7 Emergency Line:",
    },
    labels: { email: "Email:", phone: "Phone:", fax: "Fax:", mobile: "Mobile:" },
    form: {
      title: "Send us a Message",
      text: "Prefer writing to calling? Fill out the form below and we’ll get back to you within one working day.",
      name: "Your Name",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Your Email",
      emailPlaceholder: "Email Address",
      message: "Your Message",
      messagePlaceholder: "Your Message",
      privacy: "We use your information only to respond to your inquiry. ",
      privacyMore: "Learn more in our ",
      privacyBreak: true,
      privacyLink: "Privacy Policy",
      submit: "Send Message",
    },
    cards: {
      careers: {
        title: "Careers at {company}",
        text: "Join a kind, coordinated team where your work makes daily life easier for real people.",
        button: "View Careers",
      },
      locations: {
        title: "Our Locations and Partners",
        text: "{company} operates in {town}, with trusted partners in {partner1} and {partner2}. Explore where we operate and meet the organizations we collaborate with.",
        button: "View Locations and Partners",
        // Figma mobile frame: shorter label on phones
        buttonShort: "View Locations",
      },
    },
  },
};

export function getContactContent(lang) {
  return contact[lang] || contact.de;
}
