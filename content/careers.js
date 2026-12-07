/**
 * Careers page and job posts, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Careers, STERN career post).
 *
 * Jobs are listed in `jobs` (one slug for both languages:
 * /karriere/<slug>, /en/careers/<slug>). Only the nursing job has a full text
 * in Figma; the other job page shows its summary until `body` is added.
 * Author and date are Figma placeholders (see README).
 */

import { getCollection } from "@/lib/store";
import { jobBodyText } from "@/lib/rich-text";

const pages = {
  de: {
    metaTitle: "Karriere",
    intro: {
      eyebrow: "Karriere",
      // Figma (German page): the title repeats the eyebrow (English: "Grow with us"), see README
      title: "Karriere",
      text: "Für andere Menschen zu sorgen ist eine der sinnvollsten Aufgaben überhaupt. Wir bei {company} glauben daran, dass Pflege würdevoll, persönlich und von Respekt geprägt sein sollte. Deshalb suchen wir Menschen, die nicht nur fachliches Können, sondern auch echte Empathie mitbringen.",
      button: "Unser Team kennenlernen",
    },
    openings: {
      title: "Unsere aktuellen Stellenangebote",
      text: "Hier finden Sie unsere offenen Stellen in den Bereichen Pflege, Betreuung und Verwaltung. Jedes Stellenangebot enthält klare Anforderungen und bietet einen unkomplizierten Bewerbungsprozess.",
      // shown while no job is published (not in Figma)
      empty: {
        title: "Zurzeit keine offenen Stellen",
        text: "Gerade ist keine Stelle ausgeschrieben. Wir lernen Sie trotzdem gern kennen: Schicken Sie uns Ihre Initiativbewerbung über das Formular unten.",
        button: "Initiativ bewerben",
      },
    },
    button: "Mehr erfahren",
    by: "Von",
    apply: {
      title: "Jetzt bewerben",
      howTitle: "So bewerben Sie sich",
      howText: [
        "Die Bewerbung ist ganz unkompliziert: Wählen Sie eine Stelle aus, laden Sie Ihren Lebenslauf und Ihr Anschreiben hoch, und wir melden uns bei Ihnen. Wir begrüßen Bewerbungen von Menschen aller Hintergründe; die Einstellung erfolgt auf Basis von Qualifikation und Bedarf.",
        "Senden Sie uns Ihre Bewerbung über das Formular oder per E-Mail an info@medicare-frankfurt.de",
      ],
      form: {
        firstName: "Vorname",
        firstNamePlaceholder: "Vorname",
        lastName: "Nachname",
        lastNamePlaceholder: "Nachname",
        email: "Ihre E-Mail-Adresse",
        emailPlaceholder: "E-Mail-Adresse",
        position: "Stelle",
        positionPlaceholder: "Gewünschte offene Stelle",
        message: "Ihre Nachricht",
        messagePlaceholder: "Ihre Nachricht",
        files: "Lebenslauf & Anschreiben",
        filesButton: "Datei hochladen",
        privacy: "Wir verwenden Ihre Daten ausschließlich zur Bearbeitung Ihrer Bewerbung und zur Kontaktaufnahme bezüglich dieser Stelle. Erfahren Sie mehr in unserer ",
        privacyLink: "Datenschutzerklärung",
        privacyAfter: ".",
        keep: "Meine Bewerbung für zukünftige Stellen speichern (12 Monate. Sie können uns jederzeit kontaktieren, um dies zu widerrufen).",
        submit: "Nachricht senden",
      },
    },
    post: {
      eyebrow: "Unsere aktuellen Stellenangebote",
      jobsTitle: "Unsere Stellenangebote",
      apply: "Jetzt bewerben",
      contactTitle: "Ihre Ansprechpartnerin",
      mobile: "Mobil:",
      email: "E-Mail:",
    },
  },
  en: {
    metaTitle: "Careers",
    intro: {
      eyebrow: "Careers",
      title: "Grow with us",
      text: "Caring for others is one of the most meaningful things we can do. At {company}, we believe that care should be dignified, personal, and guided by respect. That’s why we look for people who bring not only skill but also empathy.",
      button: "Meet our team",
    },
    openings: {
      title: "Our Current Job Openings",
      text: "Here’s where you can explore roles across care, support, and administration. Each position includes clear requirements and a simple application process.",
      empty: {
        title: "No open positions right now",
        text: "We aren’t advertising any roles at the moment, but we’d still love to hear from you: send us an unsolicited application using the form below.",
        button: "Apply Anyway",
      },
    },
    button: "Learn More",
    by: "By",
    apply: {
      title: "Apply Now",
      howTitle: "How to apply",
      howText: [
        "Applying is straightforward: pick a role, upload your CV and cover letter, and we’ll get in touch. We welcome applicants of all backgrounds; hiring is based on qualifications and need.",
        "Submit via our application form or email info@medicare-frankfurt.de",
      ],
      form: {
        firstName: "Your Name",
        firstNamePlaceholder: "First Name",
        lastName: "Your Last Name",
        lastNamePlaceholder: "Last Name",
        email: "Your Email",
        emailPlaceholder: "Email Address",
        position: "Position",
        positionPlaceholder: "Open Position of Interest",
        message: "Your Message",
        messagePlaceholder: "Your Message",
        files: "CV & Cover Letter",
        filesButton: "Upload File",
        privacy: "We use your data only to process your application and contact you about this role. Learn more in our ",
        privacyLink: "Privacy Policy",
        privacyAfter: "",
        // Figma: "(12 months, You can …)"; capital "You" written in lower case
        keep: "Keep my application for future roles (12 months, you can contact us to withdraw at any time).",
        submit: "Send Message",
      },
    },
    post: {
      eyebrow: "Our Current Job Openings",
      jobsTitle: "Our Job Openings",
      apply: "Apply Now",
      contactTitle: "Your contact person",
      mobile: "Mobile:",
      email: "Email:",
    },
  },
};

/* Newest first. `body` is optional (see the note at the top). */
/*
 * Seed jobs: the Figma mockups. On first start they are copied into the store
 * (data/jobs.json) and from then on edited in /admin. mock: true marks them in
 * /admin so they are deleted before launch.
 */
export const seedJobs = [
  {
    slug: "registered-nurse",
    mock: true,
    image: "/images/careers/job-nurse.jpg",
    author: "John Doe",
    date: "2025-09-22",
    contact: {
      name: { de: "Frau Renata Gavrylenko", en: "Ms. Renata Gavrylenko" },
      company: { de: "Ambulante Alten- und Krankenpflege Stern GmbH", en: "Outpatient nursing and geriatric care Stern GmbH" },
      street: { de: "Große Eschenheimer Straße 9", en: "Grosse Eschenheimer Straße 9" },
      city: "60313 Frankfurt am Main",
      mobile: { label: "0176 / 311 93750", href: "tel:+4917631193750" },
      email: "gavrylenko.renata@gmail.com",
    },
    de: {
      title: "Pflegefachkraft / Pflegeassistent (m/w/d)",
      excerpt:
        "Suchen Sie eine neue Herausforderung in der Pflege? Wir suchen qualifizierte Pflegefachkräfte und Pflegeassistenten zur Verstärkung unseres Teams in der ambulanten Pflege.",
      body: {
        intro: [
          "Sie suchen eine neue Herausforderung als Pflegeassistent oder Pflegefachkraft, insbesondere im Bereich der ambulanten Pflege.",
          // Figma: "motivated"; written "motivierte"
          "Sie haben bereits erste Erfahrungen in der ambulanten oder stationären Pflege gesammelt und eine Ausbildung zur Pflegefachkraft abgeschlossen. Wir suchen motivierte und engagierte Fachkräfte zur Verstärkung unseres Teams an unserem Standort in Frankfurt am Main. Es erwartet Sie ein zukunftssicherer und familienfreundlicher Arbeitsplatz.",
        ],
        sections: [
          {
            title: "Ihr Profil",
            items: [
              "Abgeschlossene Ausbildung als Pflegefachfrau/-mann, Gesundheits- und Krankenpfleger/in, Altenpfleger/in oder Interesse an einer Karriere im sozialen Bereich",
              "Erste Berufserfahrung in einer ambulanten/stationären Pflegeeinrichtung oder in einem Krankenhaus",
              "Teamfähigkeit, Zuverlässigkeit und Freundlichkeit sowie die Bereitschaft zur Übernahme von Verantwortung",
              "Freude und Bereitschaft an der Arbeit mit Menschen jeden Alters in einem multikulturellen Arbeitsumfeld",
            ],
          },
          {
            title: "Ihre Aufgaben",
            items: [
              "Grundpflege, Betreuungsleistungen und hauswirtschaftliche Versorgung",
              "Unterstützung bei der medizinischen Behandlungspflege für unsere Kunden",
              "Eigenständige Erstellung, Führung und Organisation der Pflegedokumentation",
              "Unterstützung im Bereich des Qualitäts- und Sicherheitsmanagements",
              "Übernahme von Verantwortung als Medizinprodukte-/Arbeitssicherheitsbeauftragte(r), Ersthelfer/in oder Hygienebeauftragte(r) sowie Datenschutzbeauftragte(r)",
            ],
          },
        ],
      },
    },
    en: {
      title: "Registered Nurse / Nursing Assistant (m/f/d)",
      excerpt:
        "Are you looking for a new challenge in nursing? We are seeking qualified nurses and nursing assistants to strengthen our team in the field of outpatient care.",
      body: {
        intro: [
          "You are looking for a new challenge as a nursing assistant or nurse, particularly in the field of outpatient care.",
          "You have already gained some experience in outpatient or inpatient care and have completed training as a nurse. We are looking for motivated and dedicated professionals to join our team at our location in Frankfurt am Main. You can expect a future-proof and family-friendly workplace.",
        ],
        sections: [
          {
            title: "Your profile",
            items: [
              "Completed training as a nursing professional, nurse, geriatric nurse or interest in a career in social work",
              "First professional experience in an outpatient/inpatient care facility or in a hospital",
              "Teamwork, reliability and friendliness as well as a desire for responsibility",
              "Enjoyment and willingness to work with people of all ages in a multicultural work environment",
            ],
          },
          {
            title: "Your tasks",
            items: [
              "Basic care, support services and household services",
              "Assistance with medical care for clients",
              "Independent creation, maintenance and organization of nursing documentation",
              "Support in the area of quality/safety management",
              "Assuming responsibility as a medical device/occupational safety officer, first aid or hygiene officer, and data protection officer",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "payroll-accountant",
    mock: true,
    image: "/images/careers/job-accountant.jpg",
    author: "John Doe",
    date: "2025-09-22",
    de: {
      title: "Finanz- und Lohnbuchhalter im Gesundheitswesen (m/w/d)",
      excerpt:
        "Haben Sie Erfahrung in der Finanz- und Lohnbuchhaltung? Kommen Sie zu uns und bringen Sie Ihre Fähigkeiten im Gesundheitswesen ein, mit Schwerpunkt auf ambulanten Pflegediensten.",
    },
    en: {
      title: "Financial & Payroll Accountant Healthcare Sector (m/f/d)",
      excerpt:
        "Do you have experience in finance and payroll accounting? Join us and apply your skills in the healthcare sector, with a focus on outpatient care services.",
    },
  },
];

export function getCareersContent(lang) {
  return pages[lang] || pages.de;
}

/* jobs hidden in /admin are left out everywhere on the site */
const visible = (items) => items.filter((item) => !item.hidden);

/** Jobs in one language: { slug, image, author, date, title, excerpt, body (rich text, lib/rich-text.js), contact? } */
export async function getJobs(lang) {
  const l = lang === "en" ? "en" : "de";
  const jobs = visible(await getCollection("jobs"));
  return jobs.map(({ de, en, contact, ...job }) => ({
    ...job,
    ...(l === "en" ? en : de),
    body: jobBodyText((l === "en" ? en : de).body),
    contact: contact && {
      name: contact.name[l],
      company: contact.company[l],
      street: contact.street[l],
      city: contact.city,
      mobile: contact.mobile,
      email: contact.email,
    },
  }));
}

export async function getJob(slug, lang) {
  return (await getJobs(lang)).find((job) => job.slug === slug) || null;
}

/** Slugs of all visible jobs (for generateStaticParams and the sitemap). */
export async function getJobSlugs() {
  return visible(await getCollection("jobs")).map((job) => ({ slug: job.slug, date: job.date }));
}
