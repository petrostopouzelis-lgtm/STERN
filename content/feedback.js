/**
 * Feedback page text, German and English. Not in Figma (the footer links to the
 * page, but there is no design for it).
 */

const feedback = {
  de: {
    metaTitle: "Feedback-Formular",
    title: "Feedback",
    text: "Was machen wir gut, was können wir besser machen? Ob Lob, Kritik oder eine Barriere auf dieser Website: Wir freuen uns über Ihre Rückmeldung.",
    form: {
      title: "Schreiben Sie uns",
      topic: "Worum geht es?",
      topics: ["Lob", "Kritik oder Beschwerde", "Barriere auf der Website", "Technisches Problem oder Fehler", "Anderes Thema"],
      message: "Ihre Nachricht",
      page: "Betroffene Seite (freiwillig)",
      pagePlaceholder: "Zum Beispiel: Kontakt",
      name: "Ihr Name (freiwillig)",
      how: "Das Formular öffnet Ihr E-Mail-Programm mit einer fertigen Nachricht. Wir erhalten sie erst, wenn Sie die E-Mail absenden.",
      health: "Bitte schreiben Sie keine Angaben zu Krankheiten oder Medikamenten in die Nachricht. Rufen Sie uns dafür lieber an.",
      privacy: "Wie wir mit Ihren Angaben umgehen, lesen Sie in unserer ",
      privacyLink: "Datenschutzerklärung",
      submit: "E-Mail vorbereiten",
      done: "Ihr E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreiben Sie uns bitte direkt an ",
      subject: "Feedback zur Website",
    },
    complaints: {
      title: "Beschwerden zur Pflege",
      text: "Sie sind mit unserer Pflege oder Beratung nicht zufrieden? Bitte sagen Sie es uns. Sie können sich an Ihre Pflegekraft oder an die Pflegedienstleitung wenden: persönlich, am Telefon, schriftlich oder über das Formular oben. Wir nehmen jede Beschwerde ernst, suchen mit Ihnen nach einer Lösung und sagen Ihnen, was wir unternehmen. Eine Beschwerde hat keine Nachteile für Ihre Pflege.",
      contact: "Ansprechperson für Beschwerden:",
      outsideTitle: "Wenn Sie mit uns keine Lösung finden",
      outside: [
        "Ihre Pflegekasse. Sie hat mit uns den Versorgungsvertrag geschlossen und kann Ihrer Beschwerde nachgehen.",
        "Die Betreuungs- und Pflegeaufsicht beim Hessischen Amt für Versorgung und Soziales. Anschrift und Kontakt finden Sie im {legalNotice}.",
        "Die Unabhängige Patientenberatung Deutschland (UPD). Sie berät kostenlos und unabhängig, telefonisch unter {updPhone} und auf {updSite}.",
      ],
      legalNotice: "Impressum",
    },
    other: {
      title: "Andere Wege",
      text: "Sie möchten lieber sprechen oder ohne Namen schreiben? Rufen Sie uns an oder schicken Sie uns einen Brief.",
      phone: "Telefon:",
      email: "E-Mail:",
    },
  },
  en: {
    metaTitle: "Feedback Form",
    title: "Feedback",
    text: "What are we doing well, and what could we do better? Whether it’s praise, criticism or a barrier on this website: we’d like to hear from you.",
    form: {
      title: "Write to us",
      topic: "What is it about?",
      topics: ["Praise", "Criticism or complaint", "Barrier on the website", "Technical problem or error", "Something else"],
      message: "Your Message",
      page: "Page concerned (optional)",
      pagePlaceholder: "For example: Contact Us",
      name: "Your Name (optional)",
      how: "The form opens your email program with a prepared message. We receive it only when you send the email.",
      health: "Please do not include details of illnesses or medication in your message. Please call us instead.",
      privacy: "How we handle your information is explained in our ",
      privacyLink: "Privacy Policy",
      submit: "Prepare Email",
      done: "Your email program should open now. If it doesn’t, please write to us directly at ",
      subject: "Website feedback",
    },
    complaints: {
      title: "Complaints about care",
      text: "Are you unhappy with our care or advice? Please tell us. You can speak to your carer or to the nursing manager: in person, by phone, in writing or with the form above. We take every complaint seriously, look for a solution with you and tell you what we will do. Making a complaint will not affect your care.",
      contact: "Contact for complaints:",
      outsideTitle: "If we cannot find a solution together",
      outside: [
        "Your long-term care insurance fund (Pflegekasse). It has a care contract with us and can follow up on your complaint.",
        "The care supervisory authority at the Hessisches Amt für Versorgung und Soziales. Its address and contact details are in our {legalNotice}.",
        "The Independent Patient Advice Service Germany (UPD). It gives free, independent advice by phone on {updPhone} and at {updSite}.",
      ],
      legalNotice: "Legal Notice",
    },
    other: {
      title: "Other ways",
      text: "Would you rather talk, or write without giving your name? Call us or send us a letter.",
      phone: "Phone:",
      email: "Email:",
    },
  },
};

export function getFeedbackContent(lang) {
  return feedback[lang] || feedback.de;
}
