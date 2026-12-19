/**
 * Care service posts: one post per care service on the Services page, German
 * and English. The services are fixed (same order as the cards); in /admin
 * their image and text can be edited, but none can be added or deleted.
 *
 * Address: /leistungen/<slug> and /en/services/<slug> (one slug for both
 * languages, as with news posts, so the language switch keeps the post).
 * The Services page card, the home page tile, the "Other Posts" box and the site
 * map link here; the card shows the post's title and summary ("excerpt"). The
 * pages can be switched off in /admin/care (servicePages, config/settings.js):
 * then nothing links here and the addresses show the 404 page.
 *
 * Seed: the card title and text from content/services.js and a placeholder
 * photo, marked mock: true until the post is saved in /admin. "body":
 * paragraphs separated by a blank line; "lead": the text under the title on
 * the post page, when it differs from the summary.
 */

import { getCollection, getSettings } from "@/lib/store";
import { localizeCare, localizeCareLinks } from "@/lib/localize";
import { getServicesContent } from "@/content/services";

/* slug = icon name of the service; key = its key in content/services.js */
export const CARE_POSTS = [
  { slug: "treatment-care", key: "treatmentCare", image: "/images/sample/nurse.png" },
  { slug: "basic-care", key: "basicCare", image: "/images/care/myself-intro.jpg" },
  { slug: "home-care", key: "homeCare", image: "/images/care/loved-one-intro.jpg" },
  { slug: "domestic-help", key: "domesticHelp", image: "/images/about/how-we-care.png" },
  { slug: "preventative-care", key: "preventativeCare", image: "/images/care/care-level.jpg" },
  {
    slug: "home-adaptation",
    key: "homeAdaptation",
    image: "/images/care/care-rights.jpg",
    // placeholder: the page has no design and no text yet
    body: {
      de: "Ausführliche Informationen zu dieser Leistung folgen in Kürze. Bei Fragen beraten wir Sie gerne persönlich.",
      en: "More details about this service will follow shortly. If you have any questions, we are happy to advise you personally.",
    },
  },
  { slug: "additional-services", key: "additionalServices", image: "/images/home/care-journey.jpg" },
];

const pages = {
  de: {
    eyebrow: "Unsere Leistungen",
    readMore: "Weitere Leistungen",
    button: "Mehr erfahren",
  },
  en: {
    eyebrow: "Our Services",
    readMore: "More Services",
    button: "Read More",
  },
};

export const seedCarePosts = CARE_POSTS.map(({ slug, key, image, body }) => {
  const language = (lang) => {
    const item = getServicesContent(lang).howWeCare.items[key];
    return { title: item.title, excerpt: item.text, ...(body && { body: body[lang] }) };
  };
  return { slug, mock: true, image, de: language("de"), en: language("en") };
});

export function getCarePostsContent(lang) {
  return pages[lang] || pages.de;
}

/** The posts as stored (both languages), in card order; a missing one is its seed. */
export async function getCareEntries() {
  const stored = await getCollection("care");
  return CARE_POSTS.map(({ slug }) => stored.find((item) => item.slug === slug) || seedCarePosts.find((item) => item.slug === slug));
}

/** The posts in one language, in card order: { slug, icon, image, mock, title, excerpt, lead, body } */
export async function getCarePosts(lang) {
  return localizeCare(await getCareEntries(), lang);
}

/** Are the services' own pages switched on? */
export async function servicePagesOpen() {
  return (await getSettings()).servicePages;
}

/** The posts to link to, in one language: none while their pages are switched off. */
export async function getCareLinks(lang) {
  const [care, servicePages] = await Promise.all([getCareEntries(), servicePagesOpen()]);
  return localizeCareLinks({ care, servicePages }, lang);
}

export async function getCarePost(slug, lang) {
  return (await getCarePosts(lang)).find((post) => post.slug === slug) || null;
}
