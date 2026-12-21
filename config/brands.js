/**
 * Brand configuration per domain.
 *
 * One codebase serves three companies, each on its own domain. Logos, colours,
 * company name and contact details change between them; layout, components
 * and text are shared.
 *
 * The domain picks the brand in proxy.node.js (see `domains` below); the pages are
 * prerendered once per brand under app/[site]/[lang]. Server code reads the
 * brand with getBrand() (lib/brand.js), client components with useBrand()
 * (components/BrandProvider).
 *
 * Colours: Figma colour styles "color/primary <company>/full | light | gradient".
 * Logos: raster files exported from Figma until the final logo files arrive.
 * Everything marked TODO is listed in the "missing to finalise" document.
 */

/* Complaints about the care, for all three companies (client, 21 December 2026):
   the feedback page's form and its complaints section. */
const complaints = { feedbackEmail: "beschwerde@medicare-group.de", complaintsContact: "Nina Gavrilenko" };

// Frankfurt's contact details, from the client's list of 18 December 2026.
const frankfurtContact = {
  street: "Große Eschenheimer Straße 9",
  city: "60313 Frankfurt am Main",
  email: "kontakt@pflegedienst-stern.de",
  ...complaints, // feedbackEmail: Feedback page; without one it uses `email`
  phone: { label: "069 920 380 70", href: "tel:+496992038070" },
  phone2: { label: "069 920 380 71", href: "tel:+496992038071" },
  fax: "069 920 380 72",
  mobile: { label: "0176 845 34310", href: "tel:+4917684534310" },
  emergency: { label: "0176 845 34310", href: "tel:+4917684534310" },
  management: "Natalia Sadetskaya",
};

/* From the companies' current websites (medicare-group.de/standorte, legal notice
   of medicare-rodgau.de), read on 15 December 2026. TODO confirm all of it. */
const offenbachContact = {
  street: "Mainstraße 143",
  city: "63065 Offenbach am Main",
  email: "info@medicare-offenbach.de",
  ...complaints,
  phone: { label: "069 / 77 06 75 77", href: "tel:+496977067577" },
  fax: "069 / 77 06 75 78",
  emergency: frankfurtContact.emergency, // TODO Offenbach's own emergency number, if it has one
  management: null,
};

const rodgauContact = {
  street: "Kronberger Straße 11", // TODO confirm: medicare-group.de says Obere Marktstraße 1-3
  city: "63110 Rodgau",
  email: "info@medicare-rodgau.de",
  ...complaints,
  phone: { label: "06106 / 259 21 67", href: "tel:+4961062592167" },
  fax: "06106 / 259 21 66",
  emergency: frankfurtContact.emergency, // TODO confirm: medicare-rodgau.de still shows the old number, 0176 723 376 26
  management: null,
};

/* Public address of each site, without a trailing slash. Set the variables when
   the domains are known (see .env.example). Until then canonical links point to
   localhost: http://<company>.localhost:3000 (Frankfurt: http://localhost:3000). */
const siteUrl = (value) => (value ? value.replace(/\/+$/, "") : null);

export const brands = {
  frankfurt: {
    id: "frankfurt",
    town: "Frankfurt am Main",
    shortName: "STERN", // browser tab: "Kontakt | STERN"
    nameInText: "STERN", // page text: "Updates von STERN" (content/*.js, {company})
    careName: "Pflegedienst Stern", // page text where the client uses the longer name ({careName})
    careNameThe: "Der Pflegedienst Stern", // the same at the start of a German sentence ({theCareName})
    companyName: "Ambulante Alten- und Krankenpflege Stern GmbH",
    companyNameEn: "Outpatient geriatric and nursing care Stern GmbH", // footer of the English pages, as in Figma
    siteUrl: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
    contact: frankfurtContact,
    // TODO: the quality report PDF (About page). Until it is there, the button
    // links to the Contact page.
    documents: { qualityReport: null },
    colors: {
      primary: "#2f6a57", // color/primary frankfurt/full
      primaryLight: "#97f4d6", // color/primary frankfurt/light
      gradientStart: "#2f6a57", // color/primary frankfurt/gradient
      gradientEnd: "#5cd0ab",
      primaryContrast: "#2f6a57", // high contrast mode: already dark enough
    },
    logos: {
      full: { src: "/brand/frankfurt-full-primary.png", width: 3044, height: 1031 },
      fullWhite: { src: "/brand/frankfurt-full-white.png", width: 3044, height: 1031 },
      monogram: { src: "/brand/frankfurt-monogram-primary.png", width: 948, height: 841 },
      monogramWhite: { src: "/brand/frankfurt-monogram-white.png", width: 948, height: 841 },
    },
  },

  offenbach: {
    id: "offenbach",
    town: "Offenbach am Main",
    shortName: "Offenbach", // browser tab; the town until the company has a short name
    nameInText: "Ambulante Kranken- und Altenpflege am Main GmbH", // page text ({company}); TODO a shorter name
    careName: "Ambulante Kranken- und Altenpflege am Main GmbH",
    careNameThe: "Die Ambulante Kranken- und Altenpflege am Main GmbH",
    companyName: "Ambulante Kranken- und Altenpflege am Main GmbH", // as written in the logo; TODO confirm
    siteUrl: siteUrl(process.env.NEXT_PUBLIC_SITE_URL_OFFENBACH),
    contact: offenbachContact,
    documents: { qualityReport: null }, // TODO
    colors: {
      primary: "#00b1cc", // color/primary offenbach/full
      primaryLight: "#6eecff", // color/primary offenbach/light
      gradientStart: "#00b1cc", // color/primary offenbach/gradient
      gradientEnd: "#fab91c",
      // color/primary offenbach/text: the brand turquoise is too light for text
      // (2.4:1 on the page background), so text uses this darker shade (5.3:1).
      primaryText: "#007080",
      // High contrast mode: the same darker shade for fills too.
      primaryContrast: "#007080",
    },
    // Figma has no white full logo for Offenbach: the footer uses the white monogram.
    logos: {
      full: { src: "/brand/offenbach-full-primary.png", width: 340, height: 140 },
      fullWhite: { src: "/brand/offenbach-monogram-white.png", width: 340, height: 140 },
      monogram: { src: "/brand/offenbach-monogram-primary.png", width: 340, height: 140 },
      monogramWhite: { src: "/brand/offenbach-monogram-white.png", width: 340, height: 140 },
    },
  },

  rodgau: {
    id: "rodgau",
    town: "Rodgau",
    shortName: "Rodgau", // browser tab; the town until the company has a short name
    nameInText: "Ambulanter Pflegedienst Rodgau", // page text ({company}); TODO the real name
    careName: "Ambulanter Pflegedienst Rodgau",
    careNameThe: "Der Ambulante Pflegedienst Rodgau",
    companyName: "Ambulanter Pflegedienst Rodgau", // TODO: the company's real name (not in Figma)
    siteUrl: siteUrl(process.env.NEXT_PUBLIC_SITE_URL_RODGAU),
    contact: rodgauContact,
    documents: { qualityReport: null }, // TODO
    colors: {
      primary: "#169ed8", // color/primary rodgau/full
      primaryLight: "#bde3fa", // color/primary rodgau/light
      gradientStart: "#1aa4e0", // color/primary rodgau/gradient
      gradientEnd: "#bde3fa",
      // color/primary rodgau/text: the brand blue is too light for text (2.9:1 on
      // the page background), so text uses this darker shade (5.1:1).
      primaryText: "#0b6fa0",
      primaryContrast: "#0b6fa0", // high contrast mode: the same darker shade for fills too
    },
    // Figma has only the monogram for Rodgau, so it stands in for the full logo.
    logos: {
      full: { src: "/brand/rodgau-monogram-primary.png", width: 161, height: 138 },
      fullWhite: { src: "/brand/rodgau-monogram-white.png", width: 161, height: 138 },
      monogram: { src: "/brand/rodgau-monogram-primary.png", width: 161, height: 138 },
      monogramWhite: { src: "/brand/rodgau-monogram-white.png", width: 161, height: 138 },
    },
  },
};

export const brandIds = Object.keys(brands);
export const defaultBrandId = "frankfurt";

/* Hostname -> brand id. *.localhost works in every browser without setup, for
   trying the sites locally. TODO: add the real domains (with and without www). */
export const domains = {
  localhost: "frankfurt",
  "frankfurt.localhost": "frankfurt",
  "offenbach.localhost": "offenbach",
  "rodgau.localhost": "rodgau",
};

export function brandIdForHost(host) {
  const hostname = (host || "").split(":")[0].toLowerCase();
  return domains[hostname] || defaultBrandId;
}

export function hasBrand(id) {
  return Object.hasOwn(brands, id);
}

/** The other two companies, for the links between the sites. */
export function partnersOf(brand) {
  return brandIds.filter((id) => id !== brand.id).map((id) => brands[id]);
}

/* "Frankfurt am Main" -> "Frankfurt", as the page text names the towns */
const townName = (brand) => brand.town.replace(/ am Main$/, "");

/* Applications for all three companies go to one address (client, December 2026) */
const CAREERS_EMAIL = "bewerbung@pflegedienst-stern.de";

/**
 * Fills the company placeholders in page text (content/*.js) for one brand:
 * {company} -> "STERN" / the company's name, {careName} and {theCareName} -> the
 * longer name, {careersEmail} -> where applications go, {town} -> its town, {fullTown} -> "Frankfurt am Main", {partner1}
 * and {partner2} -> the other two towns. Takes a string, or an object or array of
 * them (a page's whole text), and returns a copy.
 */
export function brandText(value, brand) {
  if (typeof value === "string") {
    if (!value.includes("{")) return value;
    const [p1, p2] = partnersOf(brand);
    return value
      .replaceAll("{company}", brand.nameInText)
      .replaceAll("{careName}", brand.careName)
      .replaceAll("{theCareName}", brand.careNameThe)
      .replaceAll("{town}", townName(brand))
      .replaceAll("{fullTown}", brand.town)
      .replaceAll("{careersEmail}", CAREERS_EMAIL)
      .replaceAll("{partner1}", townName(p1))
      .replaceAll("{partner2}", townName(p2));
  }
  if (Array.isArray(value)) return value.map((v) => brandText(v, brand));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, brandText(v, brand)]));
  }
  return value;
}

/** CSS custom properties for a brand, written onto <html>. */
export function brandStyleVars(brand) {
  return {
    "--brand-primary": brand.colors.primary,
    "--brand-primary-light": brand.colors.primaryLight,
    "--brand-primary-text": brand.colors.primaryText || brand.colors.primary,
    "--brand-gradient-start": brand.colors.gradientStart,
    "--brand-gradient-end": brand.colors.gradientEnd,
    "--brand-primary-contrast": brand.colors.primaryContrast,
  };
}
