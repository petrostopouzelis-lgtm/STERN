/**
 * Forms and downloads (client, December 2026), German and English: the Resources
 * menu in the header and the page /ressourcen, /en/resources. Not in Figma.
 *
 * The files stay on the insurers' own sites, so visitors always get the current
 * version. If an address changes, change it here.
 */

const forms = [
  {
    id: "relief-allowance",
    href: "https://www.aok.de/gp/fileadmin/user_upload/Pflege/Abrechnung/rh_entlastungsbetrag_abtretungserklaerung.pdf",
    issuer: "AOK",
    pdf: true,
    de: {
      menu: "Abtretungserklärung Entlastungsbetrag",
      title: "Abtretungserklärung zum Entlastungsbetrag",
      text: "Mit dieser Erklärung rechnen wir den Entlastungsbetrag direkt mit Ihrer Pflegekasse ab. Sie müssen nicht in Vorleistung gehen.",
    },
    en: {
      menu: "Relief Allowance: Assignment Form",
      title: "Assignment Form for the Relief Allowance",
      text: "With this form we bill the relief allowance (Entlastungsbetrag) directly to your care insurance fund, so you don’t have to pay in advance.",
    },
  },
  {
    // the client named this form without a link: this is the Barmer's, to be confirmed
    id: "home-adaptation",
    href: "https://www.barmer.de/resource/blob/1026366/f6f19c52fbf10e784e6ad9c7e2637e2a/antrag-auf-wohnumfeldverbesserung-44190-data.pdf",
    issuer: "Barmer",
    pdf: true,
    de: {
      menu: "Antrag Wohnumfeldverbesserung",
      title: "Antrag für wohnumfeldverbessernde Maßnahmen",
      text: "Für den Zuschuss der Pflegekasse zu Umbauten in der Wohnung, zum Beispiel im Bad. Bitte stellen Sie den Antrag vor Beginn der Arbeiten.",
    },
    en: {
      menu: "Home Adaptation Application",
      title: "Application for Home Adaptation",
      text: "For the care insurance fund’s contribution to changes in your home, for example in the bathroom. Please apply before the work begins.",
    },
  },
  {
    id: "respite-care",
    href: "https://www.barmer.de/resource/blob/1022540/0902000158cafa71144c4aaeefbc7a40/antrag-auf-verhinderungspflege-44112-data.pdf",
    issuer: "Barmer",
    pdf: true,
    de: {
      menu: "Antrag Verhinderungspflege",
      title: "Antrag auf Verhinderungspflege",
      text: "Wenn Ihre Pflegeperson im Urlaub oder krank ist, beteiligt sich die Pflegekasse an den Kosten der Vertretung.",
    },
    en: {
      menu: "Respite Care Application",
      title: "Application for Respite Care",
      text: "When the person caring for you is on holiday or ill, the care insurance fund contributes to the cost of a replacement.",
    },
  },
  {
    id: "consultation-record",
    href: "https://www.gkv-spitzenverband.de/pflegeversicherung/richtlinien-vereinbarungen-formulare-37317.html",
    issuer: "GKV-Spitzenverband",
    pdf: false, // a page with the forms
    de: {
      menu: "Beratungsprotokoll § 37 Abs. 3 SGB XI",
      title: "Beratungsprotokoll nach § 37 Abs. 3 SGB XI",
      text: "Der Nachweis über den Beratungseinsatz zu Hause, wenn Sie Pflegegeld beziehen. Sie finden ihn auf der Seite des GKV-Spitzenverbands.",
    },
    en: {
      menu: "Consultation Record, § 37 (3) SGB XI",
      title: "Consultation Record under § 37 (3) SGB XI",
      text: "Proof of the advisory visit at home if you receive care allowance. You can find it on the website of the GKV-Spitzenverband.",
    },
  },
];

const page = {
  de: {
    metaTitle: "Formulare und Downloads",
    title: "Formulare und Downloads",
    text: "Nützliche Formulare rund um die Pflege. Beim Ausfüllen helfen wir Ihnen gern.",
    openPdf: "PDF öffnen",
    openSite: "Zur Website",
    newTab: "öffnet in einem neuen Tab",
    website: "Website",
    note: "Die Formulare stammen von den genannten Kassen und Verbänden. Sind Sie bei einer anderen Pflegekasse versichert, fragen Sie bitte dort nach dem passenden Formular oder sprechen Sie uns an.",
    contact: "Kontakt aufnehmen",
  },
  en: {
    metaTitle: "Forms and Downloads",
    title: "Forms and Downloads",
    text: "Useful forms for everything to do with care. We’re happy to help you fill them in. All of them are in German.",
    openPdf: "Open PDF",
    openSite: "Go to Website",
    newTab: "opens in a new tab",
    website: "Website",
    note: "The forms come from the insurers and associations named. If you are insured with a different care insurance fund, please ask them for the right form or get in touch with us.",
    contact: "Contact Us",
  },
};

export function getResourcesContent(lang) {
  const l = page[lang] ? lang : "de";
  return { ...page[l], forms: forms.map(({ de, en, ...form }) => ({ ...form, ...(l === "en" ? en : de) })) };
}
