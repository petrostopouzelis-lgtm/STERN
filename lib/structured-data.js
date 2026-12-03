import { brands, defaultBrandId } from "@/config/brands";
import { href } from "@/lib/routes";
import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/seo";

/**
 * schema.org data (JSON-LD) for search engines, rendered with <JsonLd />.
 * Only facts shown on the site are used; nothing is added.
 */

const brand = brands[defaultBrandId];
const c = brand.contact;
const [postalCode, ...cityParts] = c.city.split(" ");

const address = {
  "@type": "PostalAddress",
  streetAddress: c.street,
  postalCode,
  addressLocality: cityParts.join(" "),
  addressCountry: "DE",
};

/* "tel:+4969…" / "069 / 92 03 80 72" -> "+496992038072" */
const intl = (number) => {
  const digits = number.replace(/^tel:/, "").replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `+49${digits.slice(1)}` : digits;
};

/** The care service (home page and contact page). */
export function organizationLd(lang) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: absoluteUrl(href("home", lang)),
    logo: absoluteUrl(brand.logos.full.src),
    image: absoluteUrl("/images/home/hero.png"),
    telephone: intl(c.phone.href),
    faxNumber: intl(c.fax),
    email: c.email,
    address,
    areaServed: { "@type": "City", name: "Frankfurt am Main" },
  };
}

/** Short reference to the organisation, for articles and job posts. */
const organizationRef = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl(brand.logos.full.src),
};

/** News post or care rights post. */
export function articleLd({ type = "Article", url, title, description, image, date, author, lang }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    image: image ? [absoluteUrl(image)] : undefined,
    datePublished: date,
    author: author ? { "@type": "Person", name: author } : organizationRef,
    publisher: organizationRef,
    mainEntityOfPage: absoluteUrl(url),
    inLanguage: lang,
  };
}

/** Job post. description: HTML (Google asks for the full job text). */
export function jobPostingLd({ url, title, description, date }) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    datePosted: date,
    hiringOrganization: organizationRef,
    jobLocation: { "@type": "Place", address },
    directApply: false,
    url: absoluteUrl(url),
  };
}

/** Breadcrumb trail: [{ name, path }], home first. */
export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
