/**
 * Care service posts: one post per care service on the Services page, German
 * and English. The six services are fixed (same order as the cards); in /admin
 * their image and text can be edited, but none can be added or deleted.
 *
 * Address: /leistungen/<slug> and /en/services/<slug> (one slug for both
 * languages, as with news posts, so the language switch keeps the post).
 * The Services page card, the home page tile and the "Other Posts" box link
 * here; the card shows the post's title and summary ("excerpt").
 *
 * Seed: the card title and text from content/services.js and a placeholder
 * photo, marked mock: true until the post is saved in /admin. "body":
 * paragraphs separated by a blank line; "lead": the text under the title on
 * the post page, when it differs from the summary.
 */

import { getCollection } from "@/lib/store";
import { getServicesContent } from "@/content/services";

/* slug = icon name of the service; key = its key in content/services.js */
export const CARE_POSTS = [
  { slug: "treatment-care", key: "treatmentCare", image: "/images/sample/nurse.png" },
  { slug: "basic-care", key: "basicCare", image: "/images/care/myself-intro.jpg" },
  { slug: "home-care", key: "homeCare", image: "/images/care/loved-one-intro.jpg" },
  { slug: "domestic-help", key: "domesticHelp", image: "/images/about/how-we-care.png" },
  { slug: "preventative-care", key: "preventativeCare", image: "/images/care/care-level.jpg" },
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

export const seedCarePosts = CARE_POSTS.map(({ slug, key, image }) => {
  const language = (lang) => {
    const item = getServicesContent(lang).howWeCare.items[key];
    return { title: item.title, excerpt: item.text };
  };
  return { slug, mock: true, image, de: language("de"), en: language("en") };
});

export function getCarePostsContent(lang) {
  return pages[lang] || pages.de;
}

/** The six posts as stored (both languages), in card order; a missing one is its seed. */
export async function getCareEntries() {
  const stored = await getCollection("care");
  return CARE_POSTS.map(({ slug }) => stored.find((item) => item.slug === slug) || seedCarePosts.find((item) => item.slug === slug));
}

/** The six posts in one language, in card order: { slug, icon, image, mock, title, excerpt, lead, body } */
export async function getCarePosts(lang) {
  const l = pages[lang] ? lang : "de";
  return (await getCareEntries()).map(({ de, en, ...meta }) => ({ ...meta, icon: meta.slug, ...(l === "en" ? en : de) }));
}

export async function getCarePost(slug, lang) {
  return (await getCarePosts(lang)).find((post) => post.slug === slug) || null;
}
