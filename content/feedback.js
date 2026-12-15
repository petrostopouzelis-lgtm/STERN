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
