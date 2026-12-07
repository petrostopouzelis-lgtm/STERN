import { href } from "@/lib/routes";
import { siteUrlFor, absoluteUrl } from "@/lib/seo";
import { getBrand } from "@/lib/brand";

/**
 * schema.org data (JSON-LD) for search engines, rendered with <JsonLd />.
 * Only facts shown on the site are used; nothing is added. Everything comes
 * from the current company (config/brands.js), so each domain describes its own.
 * The functions are async (they read the page's brand); <JsonLd /> waits for them.
 */

function address(c) {
  const [postalCode, ...cityParts] = c.city.split(" ");
  return {
    "@type": "PostalAddress",
    streetAddress: c.street,
    postalCode,
    addressLocality: cityParts.join(" "),
    addressCountry: "DE",
  };
}

/* "tel:+4969…" / "069 / 92 03 80 72" -> "+496992038072" */
const intl = (number) => {
  const digits = number.replace(/^tel:/, "").replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `+49${digits.slice(1)}` : digits;
};

/** Short reference to the organisation, for articles and job posts. */
function organizationRef(brand) {
  return {
    "@type": "Organization",
    "@id": `${siteUrlFor(brand)}/#organization`,
    name: brand.companyName,
    url: siteUrlFor(brand),
    logo: absoluteUrl(brand.logos.full.src, brand),
  };
}

/** The care service (home page and contact page). */
export async function organizationLd(lang) {
  const brand = await getBrand();
  const c = brand.contact;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${siteUrlFor(brand)}/#organization`,
    name: brand.companyName,
    url: absoluteUrl(href("home", lang), brand),
    logo: absoluteUrl(brand.logos.full.src, brand),
    image: absoluteUrl("/images/home/hero.png", brand),
    telephone: intl(c.phone.href),
    faxNumber: intl(c.fax),
    email: c.email,
    address: address(c),
    areaServed: { "@type": "City", name: brand.town },
  };
}

/** News post or care rights post. */
export async function articleLd({ type = "Article", url, title, description, image, date, author, lang }) {
  const brand = await getBrand();
  return {
    "@context": "https://schema.org",
    "@type": type,
    headline: title,
    description,
    image: image ? [absoluteUrl(image, brand)] : undefined,
    datePublished: date,
    author: author ? { "@type": "Person", name: author } : organizationRef(brand),
    publisher: organizationRef(brand),
    mainEntityOfPage: absoluteUrl(url, brand),
    inLanguage: lang,
  };
}

/** Job post. description: HTML (Google asks for the full job text). */
export async function jobPostingLd({ url, title, description, date }) {
  const brand = await getBrand();
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    datePosted: date,
    hiringOrganization: organizationRef(brand),
    jobLocation: { "@type": "Place", address: address(brand.contact) },
    directApply: false,
    url: absoluteUrl(url, brand),
  };
}

/** Breadcrumb trail: [{ name, path }], home first. */
export async function breadcrumbLd(items) {
  const brand = await getBrand();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path, brand),
    })),
  };
}
