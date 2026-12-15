/* Accessibility statement with the information named in Annex 3 of the BFSG.
   "Known barriers" comes from an automated test (axe-core 4.14, WCAG 2.2 A/AA)
   of the pages on 15 December 2026 plus the list in README.md. Update it when a
   barrier is fixed. */

import { TEXT_SIZE } from "@/lib/a11y";

export const accessibility = {
  de: (f) => ({
    metaTitle: "Erklärung zur Barrierefreiheit",
    title: "Erklärung zur Barrierefreiheit",
    lead: "Wir möchten, dass alle Menschen diese Website nutzen können, auch mit Behinderungen oder altersbedingten Einschränkungen. Diese Erklärung beschreibt, was heute funktioniert, wo es noch Barrieren gibt und wie Sie uns diese melden.",
    sections: [
      { title: "Für wen und was diese Erklärung gilt", body: [`Diese Erklärung gilt für die Website von ${f.name}. Auf der Website informieren wir über unsere ambulante Pflege, Beratung, Aktuelles und Stellenangebote. Sie können uns über die Website kontaktieren und sich bewerben. Pflegeverträge werden nicht über die Website geschlossen.`] },
      { title: "Maßstab", body: ["Wir orientieren uns an den Web Content Accessibility Guidelines (WCAG) 2.2, Stufe AA, und an der europäischen Norm EN 301 549. Soweit das Barrierefreiheitsstärkungsgesetz (BFSG) und die zugehörige Verordnung (BFSGV) auf diese Website anwendbar sind, enthält diese Erklärung die Angaben nach § 14 und Anlage 3 BFSG."] },
      { title: "Stand der Barrierefreiheit", body: ["Diese Website erfüllt die Anforderungen weitgehend, aber noch nicht vollständig. Die verbleibenden Barrieren nennen wir unten."] },
      {
        title: "So unterstützt Sie die Website",
        body: [
          [
            `Im Menü „Barrierefreiheit“ oben auf jeder Seite können Sie einen hohen Kontrast einschalten, die Schrift um bis zu ${TEXT_SIZE.max - 100} Prozent vergrößern und Animationen abschalten.`,
            "Menüs, Links und Formulare lassen sich mit der Tastatur bedienen. Ein Link am Seitenanfang führt direkt zum Inhalt.",
            "Überschriften, Listen, Formularfelder und Bereiche sind für Screenreader ausgezeichnet. Aussagekräftige Bilder haben einen Alternativtext.",
            "Die Seiten passen sich an Computer, Tablet und Smartphone an.",
            "Alle Seiten gibt es auf Deutsch und Englisch.",
          ],
        ],
      },
      {
        title: "Bekannte Barrieren",
        body: [
          [
            "Weißer Text auf rosafarbenen Karten (Startseite und Leistungen) hat zu wenig Kontrast. Das gilt auf manchen Seiten auch für Text auf oder in hellen Firmenfarben und auf Farbverläufen in Kopf- und Fußzeile.",
            "Auf Smartphones hat die Beschriftung der roten Notruf-Schaltfläche etwas zu wenig Kontrast, ebenso die rote Notrufnummer auf der Seite „Über uns“.",
            "Einige Texte sind im Blocksatz gesetzt. Das kann das Lesen erschweren.",
          ],
          "**So können Sie die Barrieren umgehen:** Die Einstellung „Hoher Kontrast“ ersetzt helle Firmenfarben, Rosa und Farbverläufe durch dunkle Farben. Alle Telefonnummern finden Sie auch auf der [Kontaktseite](" + f.link("contact") + ").",
        ],
      },
      { title: "Wie wir geprüft haben", body: ["Grundlage dieser Erklärung ist eine Selbstbewertung. Am 15. Dezember 2026 haben wir die wichtigsten Seiten mit einem automatischen Prüfwerkzeug auf die WCAG-Stufen A und AA geprüft. Automatische Prüfungen finden nicht alle Barrieren. Eine Prüfung durch externe Fachleute hat bisher nicht stattgefunden."] },
      {
        title: "Barriere melden",
        body: [
          `Ist Ihnen eine Barriere aufgefallen oder brauchen Sie Inhalte in einer anderen Form? Nutzen Sie unser [Feedback-Formular](${f.link("feedback")}) oder melden Sie sich direkt:`,
          { facts: [["Telefon", f.phone], ["E-Mail", f.email], ["Post", `${f.name}, ${f.street}, ${f.city}`]] },
        ],
      },
      {
        title: "Wenn wir keine Lösung finden",
        body: [
          "Für die Überwachung des Barrierefreiheitsstärkungsgesetzes ist diese Behörde zuständig:",
          { facts: [["Behörde", f.authorities.accessibility.name], ["Anschrift", f.authorities.accessibility.address], ["Telefon", f.authorities.accessibility.phone], ["E-Mail", `[${f.authorities.accessibility.email}](mailto:${f.authorities.accessibility.email})`], ["Website", `[www.mlbf-barrierefrei.de](${f.authorities.accessibility.url})`]] },
          `Sind Sie der Ansicht, dass wir gegen das BFSG verstoßen, können Sie als Verbraucherin oder Verbraucher nach § 34 BFSG auch ein Schlichtungsverfahren beantragen: [www.schlichtungsstelle-bgg.de](${f.authorities.arbitration.url}).`,
        ],
      },
    ],
  }),
  en: (f) => ({
    metaTitle: "Accessibility Statement",
    title: "Accessibility Statement",
    lead: "We want everyone to be able to use this website, including people with disabilities or age-related limitations. This statement describes what works today, where barriers remain and how to report them to us. The German version is authoritative.",
    sections: [
      { title: "What this statement covers", body: [`This statement applies to the website of ${f.name}. The website provides information about our home care, consultation, news and job openings. You can contact us and apply for a job through the website. Care contracts are not concluded through the website.`] },
      { title: "Standard", body: ["We follow the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, and the European standard EN 301 549. Where the German Accessibility Strengthening Act (BFSG) and its ordinance (BFSGV) apply to this website, this statement contains the information required by section 14 and Annex 3 BFSG."] },
      { title: "Accessibility status", body: ["This website meets most of the requirements, but not yet all of them. The remaining barriers are listed below."] },
      {
        title: "How the website supports you",
        body: [
          [
            `In the “Accessibility” menu at the top of every page you can turn on high contrast, enlarge the text by up to ${TEXT_SIZE.max - 100} percent and turn off animations.`,
            "Menus, links and forms can be used with the keyboard. A link at the top of each page leads straight to the content.",
            "Headings, lists, form fields and regions are marked up for screen readers. Meaningful images have a text alternative.",
            "The pages adapt to computers, tablets and smartphones.",
            "All pages are available in German and English.",
          ],
        ],
      },
      {
        title: "Known barriers",
        body: [
          [
            "White text on pink cards (home page and services) has too little contrast. On some pages this also applies to text on or in light company colours and on the colour gradients in the header and footer.",
            "On smartphones, the label of the red emergency button has slightly too little contrast, as does the red emergency number on the “About Us” page.",
            "Some texts are justified, which can make them harder to read.",
          ],
          "**How to get around these barriers:** The “High Contrast” setting replaces light company colours, pink and colour gradients with dark colours. All phone numbers are also on the [contact page](" + f.link("contact") + ").",
        ],
      },
      { title: "How we tested", body: ["This statement is based on a self-assessment. On 15 December 2026 we checked the most important pages with an automated testing tool against WCAG levels A and AA. Automated tests do not find every barrier. There has been no review by external experts so far."] },
      {
        title: "Reporting a barrier",
        body: [
          `Have you noticed a barrier, or do you need content in a different form? Use our [feedback form](${f.link("feedback")}) or contact us directly:`,
          { facts: [["Phone", f.phone], ["Email", f.email], ["Post", `${f.name}, ${f.street}, ${f.city}, Germany`]] },
        ],
      },
      {
        title: "If we cannot find a solution",
        body: [
          "The following authority monitors compliance with the German Accessibility Strengthening Act:",
          { facts: [["Authority", f.authorities.accessibility.name], ["Address", `${f.authorities.accessibility.address}, Germany`], ["Phone", f.authorities.accessibility.phone], ["Email", `[${f.authorities.accessibility.email}](mailto:${f.authorities.accessibility.email})`], ["Website", `[www.mlbf-barrierefrei.de](${f.authorities.accessibility.url})`]] },
          `If you believe that we are in breach of the BFSG, you can as a consumer also apply for arbitration under section 34 BFSG: [www.schlichtungsstelle-bgg.de](${f.authorities.arbitration.url}).`,
        ],
      },
    ],
  }),
};
