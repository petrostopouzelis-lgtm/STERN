/**
 * Brand configuration per domain.
 *
 * One codebase serves three domains. Only logos and colours change between
 * them; everything else (layout, components, text) is shared.
 *
 * Right now only Frankfurt is built. Offenbach and Rodgau are listed so the
 * structure is ready, but their colours are not defined in Figma yet:
 * fill them in when the palettes are supplied, then add their domains to
 * `domains` below.
 */

export const brands = {
  frankfurt: {
    id: "frankfurt",
    companyName: "Ambulante Alten- und Krankenpflege Stern GmbH",
    // Contact details as shown in Figma. TODO confirm with the client:
    // the email domain "medicare-frankfurt.de" looks like it belongs to another company.
    contact: {
      street: "Grosse Eschenheimer Straße 9",
      city: "60313 Frankfurt am Main",
      email: "info@medicare-frankfurt.de",
      phone: { label: "069 / 92 03 80 70", href: "tel:+496992038070" },
      fax: "069 / 92 03 80 72",
      emergency: { label: "0176 723 376 26", href: "tel:+4917672337626" },
      management: "Natalia Sadetskaya",
    },
    // Partner sites linked from the home page ("I am looking for care in …"
    // buttons and the map). TODO: their web addresses aren't in Figma; until
    // they're filled in, those links go to the Locations page.
    // Documents linked from the pages. TODO: the quality report PDF (About page)
    // isn't available yet; until it is, the button links to the Contact page.
    documents: {
      qualityReport: null,
    },
    partnerSites: {
      offenbach: null,
      rodgau: null,
    },
    colors: {
      primary: "#2f6a57",       // color/primary frankfurt/full
      primaryLight: "#97f4d6",  // color/primary frankfurt/light
      gradientStart: "#2f6a57",
      gradientEnd: "#5cd0ab",
    },
    logos: {
      // Full logos are PNGs exported from Figma at their original aspect ratio (1076 x 364).
      full: { src: "/brand/frankfurt-full-primary.png", width: 1076, height: 364 },
      fullWhite: { src: "/brand/frankfurt-full-white.png", width: 1076, height: 364 },
      monogram: { src: "/brand/frankfurt-monogram-primary.png", width: 335, height: 297 },
      monogramWhite: { src: "/brand/frankfurt-monogram-white.png", width: 335, height: 297 },
    },
  },

  // Not built yet: colours to be supplied.
  offenbach: null,
  rodgau: null,
};

/** Hostname -> brand id. Add the real domains when they are known. */
export const domains = {
  localhost: "frankfurt",
};

export const defaultBrandId = "frankfurt";

export function getBrandForHost(host) {
  const hostname = (host || "").split(":")[0].toLowerCase();
  const id = domains[hostname] || defaultBrandId;
  return brands[id] || brands[defaultBrandId];
}

/** CSS custom properties for a brand, written onto <html>. */
export function brandStyleVars(brand) {
  return {
    "--brand-primary": brand.colors.primary,
    "--brand-primary-light": brand.colors.primaryLight,
    "--brand-gradient-start": brand.colors.gradientStart,
    "--brand-gradient-end": brand.colors.gradientEnd,
  };
}
