/* Impressum: § 5 DDG, § 18 (2) MStV, § 36 VSBG. No link to the EU platform for
   online dispute resolution: it was shut down on 20 July 2025. */

const registerDe = (f) =>
  f.owner
    ? []
    : [{ title: "Registereintrag", body: [{ facts: [["Register", "Handelsregister"], ["Registergericht", f.register?.court || "[[Amtsgericht, bei dem die Gesellschaft eingetragen ist]]"], ["Registernummer", f.register?.number || "[[HRB-Nummer]]"]] }] }];

/* Steuernummer and Institutionskennzeichen, for every legal form */
const numbersDe = (f) =>
  f.taxNumber || f.ikNumber
    ? [{ title: "Steuernummer und Institutionskennzeichen", body: [{ facts: [...(f.taxNumber ? [["Steuernummer", f.taxNumber]] : []), ...(f.ikNumber ? [["Institutionskennzeichen (IK)", f.ikNumber]] : [])] }] }]
    : [];
const numbersEn = (f) =>
  f.taxNumber || f.ikNumber
    ? [{ title: "Tax number and institution code", body: [{ facts: [...(f.taxNumber ? [["Tax number (Steuernummer)", f.taxNumber]] : []), ...(f.ikNumber ? [["Institution code (Institutionskennzeichen, IK)", f.ikNumber]] : [])] }] }]
    : [];

const registerEn = (f) =>
  f.owner
    ? []
    : [{ title: "Commercial register", body: [{ facts: [["Register", "Commercial register (Handelsregister)"], ["Register court", f.register?.court || "[[local court where the company is registered]]"], ["Registration number", f.register?.number || "[[HRB number]]"]] }] }];

/* § 5 (1) no. 5 DDG, only when config/legal.js sets profession */
const professionDe = (f) =>
  f.profession
    ? [{ title: "Berufsrechtliche Angaben", body: [{ facts: [["Gesetzliche Berufsbezeichnung", `${f.profession.title} (verliehen in ${f.profession.country})`], ...(f.profession.chamber ? [["Zuständige Kammer", f.profession.chamber]] : []), ["Berufsrechtliche Regelungen", "Pflegeberufegesetz (PflBG), abrufbar unter [gesetze-im-internet.de/pflbg](https://www.gesetze-im-internet.de/pflbg/)"]] }] }]
    : [];
const professionEn = (f) =>
  f.profession
    ? [{ title: "Professional information", body: [{ facts: [["Statutory professional title", `${f.profession.title} (awarded in Germany)`], ...(f.profession.chamber ? [["Professional chamber", f.profession.chamber]] : []), ["Professional regulations", "Nursing Professions Act (Pflegeberufegesetz, PflBG), available at [gesetze-im-internet.de/pflbg](https://www.gesetze-im-internet.de/pflbg/)"]] }] }]
    : [];

/* the two authorities: name and address, then phone and email where they are known */
const supervision = (f, t) => [
  [t.local, f.supervisor ? `${f.supervisor.name}, ${f.supervisor.address}` : t.localGap],
  ...(f.supervisorContact ? [[t.phone, f.supervisorContact.phones], ...(f.supervisorContact.fax ? [[t.fax, f.supervisorContact.fax]] : []), [t.email, f.supervisorContact.email]] : []),
  [t.higher, `${f.authorities.care.name}, ${f.authorities.care.address}`],
  [t.website, `[${f.authorities.care.url.replace("https://", "")}](${f.authorities.care.url})`],
];

export const legalNotice = {
  de: (f) => ({
    metaTitle: "Impressum",
    title: "Impressum",
    lead: "Angaben gemäß § 5 des Digitale-Dienste-Gesetzes (DDG)",
    sections: [
      { title: "Anbieter", body: [{ facts: [["Unternehmen", f.name], ["Anschrift", `${f.street}, ${f.city}`], ...(f.owner ? [["Inhaber/in", f.owner]] : [["Vertreten durch die Geschäftsführung", f.representative || "[[Vor- und Nachname der Geschäftsführung laut Handelsregister]]"], ...(f.procuration ? [["Prokura", f.procuration]] : [])])] }] },
      { title: "Kontakt", body: [{ facts: [["Telefon", f.phones], ["Telefax", f.fax], ...(f.mobile ? [["Mobil", f.mobile]] : []), ["E-Mail", f.email]] }] },
      ...registerDe(f),
      ...numbersDe(f),
      ...(f.vatId === false ? [] : [{ title: "Umsatzsteuer-Identifikationsnummer", body: [f.vatId ? `Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${f.vatId}` : "[[USt-IdNr. oder Wirtschafts-Identifikationsnummer, falls vorhanden; sonst entfällt dieser Abschnitt]]"] }]),
      ...(f.businessId ? [{ title: "Wirtschafts-Identifikationsnummer", body: [`Wirtschafts-Identifikationsnummer gemäß § 139c der Abgabenordnung: ${f.businessId}`] }] : []),
      {
        title: "Zulassung und Aufsicht",
        body: [
          "Wir sind ein ambulanter Pflegedienst. Die Zulassung zur Versorgung durch Versorgungsvertrag nach § 72 des Elften Buches Sozialgesetzbuch (SGB XI) erteilen die Landesverbände der Pflegekassen in Hessen.",
          "Die Aufsicht über ambulante Pflegedienste in Hessen liegt nach dem Hessischen Gesetz über Betreuungs- und Pflegeleistungen (HGBP) bei den Ämtern für Versorgung und Soziales:",
          { facts: supervision(f, { local: "Zuständige Aufsichtsbehörde", localGap: "[[örtlich zuständiges Hessisches Amt für Versorgung und Soziales mit Anschrift]]", phone: "Telefon der Behörde", fax: "Telefax der Behörde", email: "E-Mail der Behörde", higher: "Obere Aufsichtsbehörde", website: "Webseite" }) },
        ],
      },
      ...professionDe(f),
      ...(f.editor === false ? [] : [{ title: "Verantwortlich für den Inhalt", body: ["Redaktionell verantwortlich nach § 18 Abs. 2 des Medienstaatsvertrages (MStV):", { facts: [["Name", f.editor || "[[Vor- und Nachname einer Person]]"], ["Anschrift", `${f.street}, ${f.city}`]] }] }]),
      { title: "Verbraucherstreitbeilegung", body: ["Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 des Verbraucherstreitbeilegungsgesetzes)."] },
      { title: "Links zu anderen Websites", body: ["Diese Website enthält Links zu anderen Websites. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich. Beim Setzen der Links waren uns keine rechtswidrigen Inhalte bekannt. Erfahren wir von einem Rechtsverstoß, entfernen wir den betreffenden Link umgehend."] },
      { title: "Urheberrecht", body: ["Texte, Bilder und Gestaltung dieser Website sind urheberrechtlich geschützt. Eine Verwendung über die gesetzlich erlaubten Fälle hinaus bedarf unserer Zustimmung oder der Zustimmung der jeweiligen Rechteinhaber."] },
      { title: "Weitere Hinweise", body: [`Informationen zum Umgang mit Ihren Daten finden Sie in unserer [Datenschutzerklärung](${f.link("privacy")}), Angaben zur Zugänglichkeit dieser Website in der [Erklärung zur Barrierefreiheit](${f.link("accessibility")}). Wie Sie sich über unsere Pflege beschweren können, steht auf der Seite [Feedback](${f.link("feedback")}#beschwerden).`] },
    ],
  }),
  en: (f) => ({
    metaTitle: "Legal Notice",
    title: "Legal Notice",
    lead: "Information required by section 5 of the German Digital Services Act (DDG). The German version is authoritative.",
    sections: [
      { title: "Provider", body: [{ facts: [["Company", f.name], ["Address", `${f.street}, ${f.city}, Germany`], ...(f.owner ? [["Owner", f.owner]] : [["Represented by the managing directors", f.representative || "[[first and last name of the managing director as in the commercial register]]"], ...(f.procuration ? [["Authorised signatory (Prokura)", f.procuration]] : [])])] }] },
      { title: "Contact", body: [{ facts: [["Phone", f.phones], ["Fax", f.fax], ...(f.mobile ? [["Mobile", f.mobile]] : []), ["Email", f.email]] }] },
      ...registerEn(f),
      ...numbersEn(f),
      ...(f.vatId === false ? [] : [{ title: "VAT identification number", body: [f.vatId ? `VAT identification number under section 27a of the German VAT Act: ${f.vatId}` : "[[VAT ID or business identification number, if there is one; otherwise this section is removed]]"] }]),
      ...(f.businessId ? [{ title: "Business identification number", body: [`Business identification number (Wirtschafts-Identifikationsnummer) under section 139c of the German Fiscal Code: ${f.businessId}`] }] : []),
      {
        title: "Approval and supervision",
        body: [
          "We are a home care service. Approval to provide care, by a care contract under section 72 of Book XI of the German Social Code (SGB XI), is granted by the state associations of the long-term care insurance funds in Hesse.",
          "Under the Hessian Act on Care and Nursing Services (HGBP), home care services in Hesse are supervised by the state offices for social affairs (Ämter für Versorgung und Soziales):",
          { facts: supervision(f, { local: "Supervisory authority", localGap: "[[responsible Hessisches Amt für Versorgung und Soziales, with address]]", phone: "Phone of the authority", fax: "Fax of the authority", email: "Email of the authority", higher: "Higher supervisory authority", website: "Website" }) },
        ],
      },
      ...professionEn(f),
      ...(f.editor === false ? [] : [{ title: "Responsible for the content", body: ["Editorially responsible under section 18 (2) of the German State Media Treaty (MStV):", { facts: [["Name", f.editor || "[[first and last name of a person]]"], ["Address", `${f.street}, ${f.city}, Germany`]] }] }]),
      { title: "Consumer dispute resolution", body: ["We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board (section 36 of the German Consumer Dispute Resolution Act)."] },
      { title: "Links to other websites", body: ["This website contains links to other websites. Their operators are responsible for the content. We were not aware of any unlawful content when the links were set. If we learn of a violation, we will remove the link promptly."] },
      { title: "Copyright", body: ["The texts, images and design of this website are protected by copyright. Any use beyond what the law permits requires our consent or that of the respective rights holders."] },
      { title: "Further information", body: [`How we handle your data is explained in our [Privacy Policy](${f.link("privacy")}); for the accessibility of this website see the [Accessibility Statement](${f.link("accessibility")}). How to make a complaint about our care is explained on the [Feedback](${f.link("feedback")}#beschwerden) page.`] },
    ],
  }),
};
