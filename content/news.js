/**
 * News text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN News Page, STERN news post).
 *
 * Posts are added in /admin and listed newest first. A post: { slug, image,
 * author, date, de: { title, excerpt, lead?, body? }, en: {...} }. "body":
 * paragraphs separated by a blank line. "lead": the summary under the title
 * on the post page, when it differs from the card summary.
 */

import { getCollection } from "@/lib/store";
import { localizePosts } from "@/lib/localize";

const pages = {
  de: {
    metaTitle: "Aktuelles",
    eyebrow: "Aktuelles",
    title: "Updates und Einblicke aus der Welt der Pflege",
    intro: "Bleiben Sie mit den neuesten Nachrichten, Geschichten und Updates von {company} auf dem Laufenden. Von Veränderungen im Gesundheitswesen und der Pflege bis hin zu lokalen Gemeinschaftsveranstaltungen – unsere Nachrichtenseite hält Sie informiert und unterstützt Sie.",
    button: "Mehr erfahren",
    by: "Von",
    // shown while no post is published (not in Figma)
    empty: {
      title: "Bald gibt es hier Neuigkeiten",
      text: "Im Moment ist noch kein Beitrag veröffentlicht. Schauen Sie bald wieder vorbei oder sprechen Sie uns direkt an, wenn Sie Fragen zu unseren Leistungen haben.",
      button: "Kontakt aufnehmen",
      meanwhile: "Das könnte Sie jetzt schon interessieren",
      cards: {
        services: { text: "Entdecken Sie unser gesamtes Angebot an Pflege und Unterstützung.", button: "Leistungen ansehen" },
        resources: { text: "Finden Sie Anträge und Formulare rund um die Pflege.", button: "Formulare öffnen" },
        careers: { text: "Werden Sie Teil unseres Teams: alle Stellen und Ausbildungen.", button: "Zur Karriere" },
      },
    },
    readMore: "Mehr lesen",
    banner: {
      title: "Ihr Weg in der Pflege beginnt mit einem Gespräch",
      text: "Vereinbaren Sie eine persönliche Beratung und lassen Sie sich von uns dabei helfen, die passende Unterstützung zu finden.",
      button: "Beratung buchen",
    },
  },
  en: {
    metaTitle: "News",
    eyebrow: "News",
    title: "Updates and Insights from the World of Care",
    intro: "Stay connected with the latest news, stories, and updates from {company}. From changes in healthcare and caregiving to local community events, our news page keeps you informed and supported.",
    button: "Learn More",
    by: "By",
    empty: {
      title: "News is on its way",
      text: "There are no posts yet. Check back soon, or get in touch if you have any questions about our services.",
      button: "Contact Us",
      meanwhile: "In the Meantime, You Might Like",
      cards: {
        services: { text: "Discover our full range of care and support.", button: "View Our Services" },
        resources: { text: "Find applications and forms for everything to do with care.", button: "Open Forms" },
        careers: { text: "Join our team: all jobs and internships.", button: "See Careers" },
      },
    },
    readMore: "Read More",
    banner: {
      title: "Your Care Journey Starts with a Conversation",
      text: "Schedule a personal consultation and let us help you find the right support.",
      button: "Book Consultation",
    },
  },
};

/*
 * Start posts: none. The six Figma mockup posts were removed (December 2026),
 * so the News page shows its empty state until posts are added in /admin
 * (Node: data/news.json; static build: the database).
 */
export const seedPosts = [];

export function getNewsContent(lang) {
  return pages[lang] || pages.de;
}

/** Posts in one language, newest first: { slug, image, author, date, title, excerpt, lead, body } */
export async function getPosts(lang) {
  return localizePosts(await getCollection("news"), lang);
}

export async function getPost(slug, lang) {
  return (await getPosts(lang)).find((post) => post.slug === slug) || null;
}

/** Slugs of all visible posts (for generateStaticParams and the sitemap). */
export async function getPostSlugs() {
  return (await getPosts("de")).map((post) => ({ slug: post.slug, date: post.date }));
}

export { formatDate } from "@/lib/format-date";
