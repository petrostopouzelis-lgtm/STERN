/**
 * News text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN News Page, STERN news post).
 *
 * Posts are listed newest first. Only the first post has a full text in Figma
 * ("body"); the others show their summary on the post page until their text
 * is written (see README). Author and date are the Figma placeholders.
 *
 * "body": paragraphs separated by a blank line. "lead": the summary under the
 * title on the post page, when it differs from the card summary.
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
 * Seed posts: the Figma mockups. On first start they are copied into the
 * store (data/news.json) and from then on edited in /admin. mock: true marks
 * them in /admin so they are deleted before launch.
 */
export const seedPosts = [
  {
    slug: "weekend-care-program",
    mock: true,
    image: "/images/news/post-1.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Neues Wochenend-Pflegeprogramm in Frankfurt gestartet",
      excerpt: "Die ambulante Alten- und Krankenpflege Stern hat ihr Angebot um ein Tagespflegeprogramm am Wochenende erweitert, das Familien mehr Flexibilität und Entlastung bietet. Senioren können nun jeden Samstag und Sonntag an sozialen Aktivitäten und kulturellen Ausflügen teilnehmen sowie professionelle pflegerische Unterstützung in Anspruch nehmen.",
      lead: "Der Pflegedienst Stern (Ambulante Alten- und Krankenpflege) hat sein Angebot um ein Tagespflegeprogramm am Wochenende erweitert, das Familien mehr Flexibilität und Entlastung bietet. Senioren können nun jeden Samstag und Sonntag an sozialen Aktivitäten und kulturellen Ausflügen teilnehmen sowie professionelle pflegerische Unterstützung in Anspruch nehmen.",
      body: `Die ambulante Alten- und Krankenpflege Stern hat ihre Dienstleistungen durch die Einführung eines Wochenend-Tagespflegeprogramms in Frankfurt erweitert, das Familien mehr Flexibilität und Entlastung bietet und gleichzeitig das Leben von Senioren bereichert.

Das Programm, das jeden Samstag und Sonntag stattfindet, ist darauf ausgelegt, die wachsende Nachfrage nach verlässlicher Pflege außerhalb der traditionellen Wochentage zu bedienen. Senioren, die an den Wochenendterminen teilnehmen, erwartet eine sorgfältig geplante Mischung aus sozialen Aktivitäten, kulturellen Ausflügen und therapeutischen Programmen, die sowohl die geistige Stimulation als auch das körperliche Wohlbefinden fördern.

Zusätzlich zu den Aktivitäten profitieren die Teilnehmenden von der ständigen Anwesenheit professioneller Pflegefachkräfte, wodurch medizinische Bedürfnisse und persönliche Unterstützung nahtlos in den Tag integriert werden. Familien erhalten die Gewissheit, dass ihre Angehörigen von geschulten Fachkräften betreut werden, und gewinnen gleichzeitig dringend benötigte Entlastungszeit für Arbeit, Besorgungen oder Erholung.

„Da viele Familien Beruf und Pflege miteinander vereinbaren müssen, können Wochenenden besonders herausfordernd sein“, erklärt Anna Schneider, Programmkoordinatorin bei STERN Frankfurt. „Unser neues Wochenendprogramm bietet eine sichere, unterstützende und anregende Umgebung für Senioren und gibt Familien gleichzeitig den Freiraum, den sie brauchen.“

Die Initiative spiegelt die übergeordnete Mission von STERN wider, sowohl Senioren als auch ihre Familien durch praktische, verlässliche und den Menschen in den Mittelpunkt stellende Dienstleistungen zu unterstützen. Das Wochenendprogramm hat bereits während seiner Pilotphase positive Rückmeldungen erhalten, wobei die Teilnehmenden den Wert strukturierter Aktivitäten und die Möglichkeit hervorhoben, außerhalb des Zuhauses soziale Kontakte zu knüpfen.

Die Anmeldung für das Wochenend-Pflegeprogramm ist ab sofort geöffnet, wobei die Plätze begrenzt sind, um eine persönliche Betreuung und eine hohe Qualität der Unterstützung zu gewährleisten. Interessierte Familien können sich für weitere Details und Informationen zur Anmeldung direkt an STERN Frankfurt wenden.`,
    },
    en: {
      title: "New Weekend Care Program Launched in Frankfurt",
      excerpt: "Stern Outpatient Nursing & Elderly Care has expanded its services with a weekend day care program, offering families more flexibility and relief. Seniors can now enjoy social activities, cultural outings, and professional nursing support every Saturday and Sunday.",
      body: `Stern Outpatient Nursing & Elderly Care has expanded its services with the introduction of a weekend day care program in Frankfurt, offering families greater flexibility and relief while enriching the lives of seniors.

The program, which runs every Saturday and Sunday, is designed to meet the growing demand for reliable care outside the traditional weekday schedule. Seniors attending the weekend sessions can take part in a carefully planned mix of social activities, cultural outings, and therapeutic programs that encourage both mental stimulation and physical wellbeing.

In addition to the activities, participants benefit from the ongoing presence of professional nursing staff, ensuring that medical needs and personal assistance are seamlessly integrated into the day. Families gain the reassurance of knowing their loved ones are cared for by trained professionals, while also receiving much-needed respite time for work, errands, or rest.

“With many families balancing professional responsibilities and caregiving, weekends can be particularly challenging,” explains Anna Schneider, Program Coordinator at STERN Frankfurt. “Our new weekend program provides a safe, supportive, and engaging environment for seniors, while giving families the space they need.”

The initiative reflects STERN’s broader mission of supporting both seniors and their families by offering services that are practical, reliable, and human-centered. The weekend program has already received positive feedback during its pilot phase, with participants highlighting the value of structured activities and the opportunity to connect socially outside of the home.

Registration for the weekend care program is now open, with limited places available to ensure personal attention and high-quality support. Interested families can contact STERN Frankfurt directly for more details and enrollment information.`,
    },
  },
  {
    slug: "weekend-day-care",
    mock: true,
    image: "/images/news/post-2.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Erweiterung der Tagespflege am Wochenende",
      excerpt: "Wir bieten ab sofort erweiterte Öffnungszeiten für die Tagespflege am Wochenende an, um Familien mehr Flexibilität zu ermöglichen. Ganz gleich, ob Sie Zeit für die Arbeit, Besorgungen oder Erholung benötigen – Ihre Angehörigen sind in einer sicheren und anregenden Umgebung bestens versorgt.",
    },
    en: {
      title: "Weekend Day Care Expansion",
      excerpt: "We now offer extended weekend day care hours, ensuring families have more flexibility. Whether you need time for work, errands, or rest, your loved ones are cared for in a safe and stimulating environment.",
    },
  },
  {
    slug: "caregiver-support-initiative",
    mock: true,
    image: "/images/news/post-3.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Initiative zur Unterstützung pflegender Angehöriger eingeführt",
      excerpt: "Um pflegende Angehörige zu entlasten, bietet Stern ab sofort kostenlose Beratungen zu Pflegerechten an und unterstützt Familien dabei, sich bei finanziellen Leistungen und gesetzlichen Ansprüchen zurechtzufinden. Die Initiative zielt darauf ab, die Partnerschaft zwischen Pflegepersonen und professionellen Pflegefachkräften zu stärken.",
    },
    en: {
      title: "Caregiver Support Initiative Introduced",
      excerpt: "To ease the burden on family caregivers, Stern now provides free consultations on care rights, helping families navigate financial benefits and legal entitlements. The initiative aims to strengthen the partnership between caregivers and professional nursing staff.",
    },
  },
  {
    slug: "activity-program",
    mock: true,
    image: "/images/news/post-4.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Innovatives Beschäftigungsprogramm für Senioren",
      excerpt: "Von Malworkshops über geführte Spaziergänge bis hin zu Musikstunden – der neue Aktivitätsplan von Stern konzentriert sich darauf, Freude, Selbstständigkeit und soziale Kontakte unter den Pflegebedürftigen zu fördern. Das Programm ist auf individuelle Bedürfnisse zugeschnitten und stellt sicher, dass sich jeder Teilnehmer eingebunden und geschätzt fühlt.",
    },
    en: {
      title: "Innovative Activity Program for Seniors",
      excerpt: "From painting workshops to guided walks and music sessions, Stern’s new activity plan focuses on fostering joy, independence, and social connections among care receivers. The program is tailored to individual needs, ensuring every participant feels engaged and valued.",
    },
  },
  {
    slug: "personalized-care-plans",
    mock: true,
    image: "/images/news/post-5.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Individuelle Pflegepläne",
      excerpt: "Jeder Mensch in unserer Pflege ist einzigartig. Deshalb bieten wir ab sofort personalisierte Pflegepläne an, die medizinische Bedürfnisse, das emotionale Wohlbefinden und persönliche Vorlieben berücksichtigen, um eine würdevolle und ganzheitliche Unterstützung zu gewährleisten.",
    },
    en: {
      title: "Personalized Care Plans",
      excerpt: "Every individual in our care is unique. That’s why we now offer personalized care plans that take into account medical needs, emotional well-being, and personal preferences ensuring dignified and holistic support.",
    },
  },
  {
    slug: "family-caregiver-support",
    mock: true,
    image: "/images/news/post-6.png",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Unterstützung für pflegende Angehörige",
      excerpt: "Weil auch Pflegepersonen Fürsorge benötigen, haben wir eine Initiative ins Leben gerufen, die Schulungen, Informationsmaterialien und praktische Ratschläge bietet. Unser Ziel ist es, das Vertrauen und das Wohlbefinden von Familienmitgliedern zu stärken, die sich der Pflege ihrer Liebsten zu Hause widmen.",
    },
    en: {
      title: "Support for Family Caregivers",
      excerpt: "Because caregivers need care, too, we have launched an initiative offering training, educational resources, and practical advice. Our goal is to strengthen the confidence and well-being of family members who dedicate themselves to caring for loved ones at home.",
    },
  },
];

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
