/**
 * Facts for the legal pages (content/legal/*.js), per company.
 *
 * null = not known yet: the pages show a highlighted gap that says what belongs
 * there. Fill a value in here and it appears in German and English.
 *
 * reviewed: set to true once the texts have been checked for this company
 * (docs/legal-review.md). Until then the pages carry a "draft" notice and are
 * kept out of search engines.
 */

/* The same for all three, as the sites share a host */
const shared = {
  reviewed: false,
  updated: "2026-12-18", // date shown as "Stand" / "Last updated"
  // Taken from the host's own website; check that this is the contract partner
  host: { name: "united-domains GmbH", address: "Gautinger Straße 10, 82319 Starnberg" },
  // How long the host keeps its server logs, in days: at most 60 to 90 days according to the privacy
  // notice of united-domains of 28 August 2025 (section 11). The upper limit is used; confirm with united-domains.
  logDays: 90,
  // Managing director(s), as in the commercial register. The same people sign for the news section (editor).
  representative: null,
  taxNumber: null, // Steuernummer: only shown when it is set
  ikNumber: null, // Institutionskennzeichen (IK) of the care service: only shown when it is set
  procuration: null, // Prokura: full names, shown under the managing directors when set
  owner: null, // only for a company that is not a GmbH
  register: null, // { court: "Amtsgericht …", number: "HRB …" }
  vatId: null, // "DE…"; set to false if there is none (the section disappears)
  businessId: null, // Wirtschafts-Identifikationsnummer, "DE…": only shown when it is set
  editor: null, // a person's full name (§ 18 (2) MStV); set to false to leave the section out
  dataProtectionOfficer: null, // { email, phone } (a name too if the client gives one: name); false if none has to be named
  supervisor: null, // the local office: { name, address, phones: [label], emails: [address], fax? }
  // Only if the lawyer says § 5 (1) no. 5 DDG applies (regulated profession, docs/legal-review.md):
  // { title: "Pflegefachfrau / Pflegefachmann", country: "Deutschland", chamber: null or "…" }. null: no section.
  profession: null,
};

/* The local supervisory office, the same for all three companies (client, 21 December 2026).
   Both contacts, as Petros asked: the office's general one (client's screenshot, 21 December)
   and its care supervision's (HGBP, client's list of 18 December). */
const supervisor = {
  name: "Hessisches Amt für Versorgung und Soziales Frankfurt am Main, Betreuungs- und Pflegeaufsicht (HGBP)",
  address: "Walter-Möller-Platz 1, 60439 Frankfurt am Main",
  phones: ["069 1567-1", "0611 327 644 879"],
  emails: ["post@havs-fra.hessen.de", "hgbp@havs-fra.hessen.de"],
  fax: "0611 327644 893",
};

/* Data protection officer: one address for all three companies, a phone per company
   (client, 21 December 2026). No name was given; Art. 13 GDPR only asks for the contact details. */
const dpo = (phone) => ({ email: "datenschutz@medicare-group.de", phone });

/* From the client's lists of 18 and 21 December 2026 */
const frankfurtFacts = {
  representative: "Renata Gavrylenko, Ievgenii Grebeniuk, Selim Arslan",
  procuration: "Nina Gavrilenko",
  register: { court: "Amtsgericht Frankfurt am Main", number: "HRB 119938" },
  taxNumber: "014 228 33085",
  ikNumber: "462 646 208",
  vatId: false,
  businessId: "DE476152714",
  editor: false, // the client crossed the section out; to be confirmed by the lawyer (docs/legal-review.md)
  dataProtectionOfficer: dpo("+49 176 56430499"),
  supervisor,
};

const offenbachFacts = {
  representative: "Ievgenii Grebeniuk",
  procuration: "Nina Gavrilenko",
  register: { court: "Amtsgericht Offenbach am Main", number: "HRB 46496" },
  taxNumber: "035 228 31847",
  ikNumber: "462 644 796",
  vatId: false, // "in progress" (client, 21 December 2026): add it here once it is issued
  editor: false, // as Frankfurt; to be confirmed by the lawyer
  dataProtectionOfficer: dpo("+49 176 56430499"),
  supervisor,
};

/* A sole proprietorship (Einzelunternehmen), not in the commercial register */
const rodgauFacts = {
  owner: "Renata Gavrylenko",
  taxNumber: "044 820 30572",
  ikNumber: "460 601 303",
  vatId: false, // none (client, 21 December 2026)
  editor: false, // as Frankfurt; to be confirmed by the lawyer
  dataProtectionOfficer: dpo("+49 152 26881405"),
  supervisor,
};

export const legal = {
  frankfurt: { ...shared, ...frankfurtFacts, legalName: "Ambulante Alten- und Krankenpflege Stern GmbH" },
  offenbach: { ...shared, ...offenbachFacts, legalName: "Ambulante Kranken- und Altenpflege am Main GmbH" },
  rodgau: { ...shared, ...rodgauFacts, legalName: "Pflegedienst Rodgau (Einzelunternehmen)" },
};

/* Authorities, checked on their own websites on 15 December 2026 */
export const authorities = {
  dataProtection: {
    name: "Der Hessische Beauftragte für Datenschutz und Informationsfreiheit",
    address: "Wilhelmstraße 7, 65185 Wiesbaden",
    phone: "0611 1408-0",
    email: "poststelle@datenschutz.hessen.de",
    url: "https://datenschutz.hessen.de",
  },
  care: {
    name: "Hessisches Landesamt für Gesundheit und Pflege (HLfGP)",
    address: "Heinrich-Hertz-Straße 5, 64295 Darmstadt",
    url: "https://hlfgp.hessen.de",
  },
  accessibility: {
    name: "Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF)",
    address: "Carl-Miller-Straße 6, 39112 Magdeburg",
    phone: "+49 391 289 230 23",
    email: "kontakt@mlbf-barrierefrei.de",
    url: "https://www.mlbf-barrierefrei.de",
  },
  arbitration: { url: "https://www.schlichtungsstelle-bgg.de" },
  // Free advice line as given by the Federal Ministry of Health (February 2026); used on the feedback page
  patientAdvice: { name: "Unabhängige Patientenberatung Deutschland (UPD)", phone: "0800 011 77 22", url: "https://patientenberatung.de" },
};
