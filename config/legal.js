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
  updated: "2026-12-15", // date shown as "Stand" / "Last updated"
  // Taken from the host's own website; check that this is the contract partner
  host: { name: "united-domains GmbH", address: "Gautinger Straße 10, 82319 Starnberg" },
  logDays: null, // how long the host keeps its server logs, in days
  // Managing director(s), as in the commercial register. The same people sign for the news section (editor).
  representative: null,
  owner: null, // only for a company that is not a GmbH
  register: null, // { court: "Amtsgericht …", number: "HRB …" }
  vatId: null, // "DE…"; set to false if there is none (the section disappears)
  editor: null, // a person's full name (§ 18 (2) MStV)
  dataProtectionOfficer: null, // contact details; set to false if none has to be named
  supervisor: null, // the local office for "Versorgung und Soziales", with address
};

export const legal = {
  frankfurt: { ...shared, legalName: "Ambulante Alten- und Krankenpflege Stern GmbH" },
  offenbach: { ...shared, legalName: "Ambulante Kranken- und Altenpflege am Main GmbH" },
  // legalName: the exact name and legal form are not known; owner: from the legal notice of the current site
  rodgau: { ...shared, legalName: null, owner: "Renata Gavrylenko" },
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
  care: { name: "Hessisches Landesamt für Gesundheit und Pflege (HLfGP)", url: "https://hlfgp.hessen.de" },
  accessibility: {
    name: "Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF)",
    address: "Carl-Miller-Straße 6, 39112 Magdeburg",
    phone: "+49 391 289 230 23",
    email: "kontakt@mlbf-barrierefrei.de",
    url: "https://www.mlbf-barrierefrei.de",
  },
  arbitration: { url: "https://www.schlichtungsstelle-bgg.de" },
};
