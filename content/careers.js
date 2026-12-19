/**
 * Careers page and job posts, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Careers, STERN career post).
 *
 * The jobs and internships themselves: content/job-listings.js (start content)
 * and /admin. {careersEmail} is filled in by brandText() (config/brands.js).
 */

import { getCollection } from "@/lib/store";
import { localizeOpenings } from "@/lib/localize";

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
      text: "Hier finden Sie unsere offenen Stellen und Ausbildungsplätze in der Pflege. Jedes Angebot enthält klare Anforderungen und bietet einen unkomplizierten Bewerbungsprozess.",
      // shown while no job is published (not in Figma)
      empty: {
        title: "Zurzeit keine offenen Stellen",
        text: "Gerade ist keine Stelle ausgeschrieben. Wir lernen Sie trotzdem gern kennen: Schicken Sie uns Ihre Initiativbewerbung über das Formular unten.",
        button: "Initiativ bewerben",
      },
    },
    // benefits and trainings compared (client, December 2026; not in Figma)
    benefits: {
      title: "Das bieten wir unseren Mitarbeitenden",
      items: [
        { icon: "dumbbell", title: "Fitnesskurse", text: "Gesundheitsförderung durch Kooperationspartner" },
        { icon: "translate", title: "Deutschkurse", text: "Sprachliche und berufliche Förderung" },
        { icon: "graduation-cap", title: "Interne Schulungen", text: "Wissen erweitern und Kompetenzen stärken" },
        { icon: "stethoscope", title: "Fachliche Einblicke", text: "Neue Pflegebereiche kennenlernen" },
        { icon: "gift", title: "Mitarbeiter-Goodies", text: "Regelmäßige Zeichen der Wertschätzung" },
        { icon: "sun", title: "Sommerfeste", text: "Gemeinsam den Sommer genießen" },
        { icon: "snowflake", title: "Winterfeiern", text: "Gemeinsam das Jahr feiern" },
        { icon: "trend-up", title: "Karriereperspektiven", text: "Persönlich und beruflich wachsen" },
        { icon: "heart-handshake", title: "Teamkultur", text: "Menschlichkeit, Vielfalt und Respekt" },
      ],
    },
    training: {
      title: "Ausbildung in der Pflege",
      text: "Zwei Wege in den Pflegeberuf im Vergleich.",
      columns: ["Pflegefachfrau / Pflegefachmann", "Pflegefach\u00adassistentin / Pflegefach\u00adassistent"],
      rows: [
        { label: "Ausbildungsdauer", values: ["3 Jahre", "18 Monate"] },
        { label: "Art der Ausbildung", values: ["Generalistische Pflege\u00adausbildung", "Generalistische Assistenz\u00adausbildung ab 2027"] },
        { label: "Theoretischer und praktischer Unterricht", values: ["2.100 Stunden", "1.050 Stunden"] },
        { label: "Praktische Ausbildung", values: ["2.500 Stunden", "1.280 Stunden"] },
        { label: "Gesamtausbildungsumfang", values: ["4.600 Stunden", "2.330 Stunden"] },
        { label: "Nach der Ausbildung", values: ["Eigen\u00adverantwortliche Gestaltung und Steuerung von Pflege\u00adprozessen nach erfolgreichem Abschluss.", "Qualifizierte Durchführung pflegerischer Maßnahmen unter Beachtung der Pflegeprozess\u00adverantwortung der Pflegefachkraft."] },
      ],
      benefitsTitle: "Das bieten wir unseren Auszubildenden",
      benefits: [
        { icon: "graduation-cap", title: "Praxisanleitung", text: "Persönliche Ausbildungsbegleitung" },
        { icon: "translate", title: "Deutschkurse", text: "Sprachliche und berufliche Förderung" },
        { icon: "book", title: "Interne Schulungen", text: "Zusätzliches Fachwissen für die Praxis" },
        { icon: "stethoscope", title: "Vielfältige Einblicke", text: "Unterschiedliche Pflegebereiche entdecken" },
        { icon: "dumbbell", title: "Fitnesskurse", text: "Gesundheitsförderung über Kooperationspartner" },
        { icon: "gift", title: "Azubi-Goodies", text: "Regelmäßige kleine Aufmerksamkeiten" },
        { icon: "sun", title: "Sommerfeste", text: "Gemeinsame Erlebnisse" },
        { icon: "snowflake", title: "Winterfeiern", text: "Gemeinsam das Jahr feiern" },
        { icon: "trend-up", title: "Zukunftsperspektiven", text: "Persönlich und beruflich wachsen" },
      ],
    },
    button: "Mehr erfahren",
    by: "Von",
    // the tag on each card and post (not in Figma)
    kinds: { job: "Job", internship: "Ausbildung" },
    apply: {
      title: "Jetzt bewerben",
      howTitle: "So bewerben Sie sich",
      howText: [
        "Die Bewerbung ist ganz unkompliziert: Wählen Sie eine Stelle aus, laden Sie Ihren Lebenslauf und Ihr Anschreiben hoch, und wir melden uns bei Ihnen. Wir begrüßen Bewerbungen von Menschen aller Hintergründe; die Einstellung erfolgt auf Basis von Qualifikation und Bedarf.",
        "Senden Sie uns Ihre Bewerbung über das Formular oder per E-Mail an {careersEmail}",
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
      contactTitle: "Ihr Ansprechpartner",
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
      text: "Here’s where you can explore our jobs and internships in care. Each position includes clear requirements and a simple application process.",
      empty: {
        title: "No open positions right now",
        text: "We aren’t advertising any roles at the moment, but we’d still love to hear from you: send us an unsolicited application using the form below.",
        button: "Apply Anyway",
      },
    },
    // benefits and trainings compared (client, December 2026; not in Figma)
    benefits: {
      title: "What We Offer Our Employees",
      items: [
        { icon: "dumbbell", title: "Fitness courses", text: "Health promotion through partner companies" },
        { icon: "translate", title: "German courses", text: "Support with language and career" },
        { icon: "graduation-cap", title: "In-house training", text: "Broaden your knowledge and strengthen your skills" },
        { icon: "stethoscope", title: "Professional insights", text: "Get to know new areas of care" },
        { icon: "gift", title: "Employee goodies", text: "Regular tokens of appreciation" },
        { icon: "sun", title: "Summer parties", text: "Enjoying the summer together" },
        { icon: "snowflake", title: "Winter celebrations", text: "Celebrating the year together" },
        { icon: "trend-up", title: "Career prospects", text: "Grow personally and professionally" },
        { icon: "heart-handshake", title: "Team culture", text: "Humanity, diversity and respect" },
      ],
    },
    training: {
      title: "Training in Nursing Care",
      text: "Two ways into the nursing profession, side by side.",
      columns: ["Registered Nurse (Pflegefachfrau / Pflegefachmann)", "Nursing Assistant (Pflegefach\u00adassistentin / Pflegefach\u00adassistent)"],
      rows: [
        { label: "Length of training", values: ["3 years", "18 months"] },
        { label: "Type of training", values: ["Generalist nursing training", "Generalist assistant training from 2027"] },
        { label: "Theoretical and practical lessons", values: ["2,100 hours", "1,050 hours"] },
        { label: "Practical training", values: ["2,500 hours", "1,280 hours"] },
        { label: "Total training", values: ["4,600 hours", "2,330 hours"] },
        { label: "After the training", values: ["Planning and managing care processes on your own responsibility after successfully qualifying.", "Skilled delivery of nursing care, with responsibility for the care process resting with the registered nurse."] },
      ],
      benefitsTitle: "What We Offer Our Trainees",
      benefits: [
        { icon: "graduation-cap", title: "Practical guidance", text: "Personal support throughout your training" },
        { icon: "translate", title: "German courses", text: "Support with language and career" },
        { icon: "book", title: "In-house training", text: "Extra expertise for everyday practice" },
        { icon: "stethoscope", title: "Varied insights", text: "Discover different areas of care" },
        { icon: "dumbbell", title: "Fitness courses", text: "Health promotion through partner companies" },
        { icon: "gift", title: "Trainee goodies", text: "Small treats on a regular basis" },
        { icon: "sun", title: "Summer parties", text: "Shared experiences" },
        { icon: "snowflake", title: "Winter celebrations", text: "Celebrating the year together" },
        { icon: "trend-up", title: "Future prospects", text: "Grow personally and professionally" },
      ],
    },
    button: "Learn More",
    by: "By",
    kinds: { job: "Job", internship: "Internship" },
    apply: {
      title: "Apply Now",
      howTitle: "How to apply",
      howText: [
        "Applying is straightforward: pick a role, upload your CV and cover letter, and we’ll get in touch. We welcome applicants of all backgrounds; hiring is based on qualifications and need.",
        "Submit via our application form or email {careersEmail}",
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
export function getCareersContent(lang) {
  return pages[lang] || pages.de;
}

/** Jobs, then internships, in one language: { kind, slug, image, author, date, title, excerpt, body (rich text, lib/rich-text.js), contact? } */
export async function getJobs(lang) {
  const [jobs, internships] = await Promise.all([getCollection("jobs"), getCollection("internships")]);
  return localizeOpenings({ jobs, internships }, lang);
}

export async function getJob(slug, lang) {
  return (await getJobs(lang)).find((job) => job.slug === slug) || null;
}

/** Slugs of all visible jobs and internships (for generateStaticParams and the sitemap). */
export async function getJobSlugs() {
  return (await getJobs("de")).map((job) => ({ slug: job.slug, date: job.date }));
}
