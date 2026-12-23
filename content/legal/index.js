import { authorities, legal } from "@/config/legal";
import { href } from "@/lib/routes";
import { accessibility } from "./accessibility";
import { cookies } from "./cookies";
import { legalNotice } from "./legal-notice";
import { privacy } from "./privacy";

/* links in the text's own format (see below); telLink: from a German number as printed */
const phoneLink = (phone) => `[${phone.label}](${phone.href})`;
const mailLink = (email) => `[${email}](mailto:${email})`;
const telLink = (label) => `[${label}](tel:+49${label.replace(/\D/g, "").slice(1)})`;

/**
 * Texts of the legal pages. Not in Figma. DRAFTS: written for what this site
 * does, to be checked by the client and a lawyer (docs/legal-review.md).
 *
 * Each text is a function of the facts below and returns
 *   { metaTitle, title, lead, sections: [{ title, body: [block] }] }
 * block: "paragraph" | ["list", "items"] | { title } | { facts: [[label, value]] } | { box: "highlighted paragraph" }
 * In the text: [label](address) is a link, [[…]] a gap still to be filled in, **…** bold.
 */
const texts = { privacy, cookies, legalNotice, accessibility };

/** key: the page's route key (lib/routes.js) */
export function getLegalText(key, brand, lang) {
  const l = lang === "en" ? "en" : "de";
  const facts = legal[brand.id];
  const c = brand.contact;
  return texts[key][l]({
    ...facts,
    name: facts.legalName || `${brand.companyName} [[${l === "en" ? "exact company name and legal form" : "genaue Firma und Rechtsform"}]]`,
    street: c.street,
    city: c.city,
    phone: phoneLink(c.phone),
    phones: [c.phone, c.phone2].filter(Boolean).map(phoneLink).join(", "),
    mobile: c.mobile && phoneLink(c.mobile),
    fax: c.fax,
    email: mailLink(c.email),
    supervisorContact: facts.supervisor && {
      phones: facts.supervisor.phones.map(telLink).join(", "),
      email: facts.supervisor.emails.map(mailLink).join(", "),
      fax: facts.supervisor.fax,
    },
    authorities,
    link: (route) => href(route, l),
  });
}

export const isReviewed = (brand) => legal[brand.id].reviewed;
export const legalUpdated = (brand) => legal[brand.id].updated;

/** Labels around the texts */
const ui = {
  de: {
    draftTitle: "Entwurf",
    draft: "Dieser Text ist noch nicht rechtlich geprüft. Farbig markierte Stellen müssen ergänzt werden.",
    contents: "Inhalt",
    updated: "Stand:",
    gap: "Noch zu ergänzen:",
  },
  en: {
    draftTitle: "Draft",
    draft: "This text has not been legally reviewed yet. Highlighted passages still need to be completed.",
    contents: "Contents",
    updated: "Last updated:",
    gap: "To be completed:",
  },
};
export const getLegalUi = (lang) => ui[lang] || ui.de;
