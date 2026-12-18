/**
 * About page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN About Us Page - Standard PC).
 * The on-call number comes from config/brands.js.
 */

const about = {
  de: {
    metaTitle: "Über uns",
    intro: {
      eyebrow: "Über uns",
      title: "Zuverlässige, respektvolle häusliche Pflege in Frankfurt am Main.",
      text: ["Wir helfen Menschen, gut zu Hause zu leben.", "Sicher, unabhängig und in Würde."],
      urgent: "Bei dringendem Bedarf lautet unsere Rufbereitschaft",
    },
    promise: {
      title: "Unsere Mission & Unser Versprechen",
      items: [
        "Die Würde steht an erster Stelle. Eine Pflege, die jeden Menschen als Mensch behandelt und nicht als Fall.",
        "Unabhängigkeit bewahren. Wir konzentrieren uns auf Fähigkeiten, Routinen und das Leben, das Sie sich wünschen.",
        "Klare, organisierte und koordinierte Hilfe. Wir übernehmen den Papierkram mit den Kranken- und Pflegekassen sowie Sozialämtern und begleiten Sie durch alle Schritte.",
        "Für Familien und Angehörige da. Beratung, Schulung und Entlastung zu jeder Zeit, wenn Sie eine Pause oder Unterstützung brauchen.",
      ],
    },
    values: {
      title: "Unsere Werte",
      lead: "Respekt, Zuverlässigkeit, Mitgefühl, Transparenz und kulturelle Kompetenz.",
      text: "Das sind keine Slogans; sie prägen die Fortbildung, den Alltag und unsere Kommunikation. Unser Team bildet sich ständig weiter, um die Fähigkeiten auf dem neuesten Stand und die Qualität konstant hoch zu halten.",
      button: "Unser Leitbild lesen",
    },
    howWeCare: {
      title: "Wie wir pflegen",
      expectTitle: "Was Sie erwartet",
      steps: [
        { title: "Kennenlernen, zuhören & einschätzen.", text: ["Eine Pflegefachkraft besucht Sie, ermittelt Ihren Bedarf und vereinbart gemeinsam mit Ihnen einen Versorgungsplan."] },
        { title: "Planen & koordinieren.", text: ["Wir stimmen uns mit Ihrem Arzt und Ihrer Kasse ab (SGB V/XI, wo zutreffend)."] },
        { title: "Pflege zu Hause.", text: ["Behandlungspflege (z. B. Wundversorgung, Injektionen), Grundpflege (Mobilität, Hygiene, Ernährung), Haushaltshilfe und soziale Unterstützung."] },
        { title: "Überprüfen & anpassen.", text: ["Wir überprüfen die Fortschritte und aktualisieren den Plan gemeinsam. Wir decken auch geplante oder ungeplante Ausfälle von pflegenden Angehörigen durch Verhinderungspflege ab."] },
      ],
      qualityTitle: "Qualität & Sicherheit",
      qualityText: "Unabhängige Qualitätsprüfungen (MDK) und kontinuierliche Personalschulungen bilden das Fundament unserer Pflege. Details zu Audits, Organisation und Patientenfeedback finden Sie in unserem Transparenzbericht.",
      qualityItems: [
        { title: "Kontinuierliche Weiterbildung.", text: "Regelmäßige interne Fortbildungen halten die Standards hoch und konstant." },
        { title: "Infektionsschutz & Hygiene.", text: "Die Haushaltshilfe folgt strengen Hygienepraktiken (Flächendesinfektion, sicherer Umgang mit Lebensmitteln)." },
      ],
      button: "Qualitätsbericht ansehen (PDF)",
    },
    languages: {
      title: "Sprachen & kulturelle Kompetenz",
      text: "Pflege funktioniert am besten, wenn Menschen sich verstanden fühlen. Neben Deutsch spricht unser mehrsprachiges Team über 12 Sprachen, was Gespräche in Ihrer Muttersprache und eine kultursensible Unterstützung ermöglicht.",
    },
    team: {
      title: "Lernen Sie die Menschen hinter Ihrer Pflege kennen",
      text: "Gute Pflege ist menschlich. Lernen Sie die qualifizierten Pflegekräfte, Betreuer und Koordinatoren kennen, die Sie unterstützen – sehen Sie Aufgabenbereiche, Qualifikationen und gesprochene Sprachen ein.",
      button: "Unser Team kennenlernen",
    },
    where: {
      title: "Wo wir pflegen",
      text: "Wir sind in Frankfurt und dem breiteren Rhein-Main-Gebiet für Sie da. Finden Sie Ihr nächstgelegenes Team, Details zu lokalen Diensten, Öffnungszeiten und Anfahrtsbeschreibungen.",
      button: "Standorte & Einzugsgebiet ansehen",
    },
    consultation: {
      title: "Lassen Sie uns über Ihre Optionen sprechen",
      text: "Vereinbaren Sie eine kostenlose Beratung. Wir besprechen den Bedarf und erläutern die Optionen in verständlicher Sprache.",
      button: "Beratung buchen",
    },
  },

  en: {
    metaTitle: "About Us",
    intro: {
      eyebrow: "About Us",
      title: "Reliable, respectful home care in Frankfurt-Main.",
      text: ["We help people live well at home.", "Safely, independently, and with dignity."],
      urgent: "For urgent needs, our on-call line is",
    },
    promise: {
      title: "Our mission & promise",
      items: [
        "Dignity first. Care that treats every person as a person, not a case.",
        "Independence, preserved. We focus on abilities, routines, and the life you want.",
        "Clear, organised, and coordinated help. We handle the paperwork with health and care insurers and social welfare offices, and support you through every step.",
        "Here for families and relatives. Advice, training, and respite at any time, whenever you need a break or support.",
      ],
    },
    values: {
      title: "Our values",
      lead: "Respect, reliability, compassion, transparency, and cultural competence.",
      text: "These aren’t slogans; they shape training, daily routines, and how we communicate. Our team receives ongoing education to keep skills current and quality consistently high.",
      button: "Read Our Mission Statement",
    },
    howWeCare: {
      title: "How we Care",
      expectTitle: "What to expect",
      steps: [
        { title: "Get to know you, listen & assess.", text: ["A registered nurse visits you, identifies your needs, and agrees a care plan together with you."] },
        { title: "Plan & coordinate.", text: ["We align with your physician and insurer (SGB V/XI where applicable)."] },
        { title: "Care at home.", text: ["Treatment care (e.g., wound care, injections), basic care (mobility, hygiene, nutrition), household help, and social support."] },
        { title: "Review & adjust.", text: ["We check progress and update the plan together.", "We also cover planned or unplanned absences of family caregivers with Verhinderungspflege (relief care)."] },
      ],
      qualityTitle: "Quality & safety",
      qualityText: "Independent quality checks (MDK) and continuous staff training underpin our care. See our transparency report for details on audits, organization, and patient feedback.",
      qualityItems: [
        { title: "Continuous training.", text: "Regular in-service education keeps standards high and consistent." },
        { title: "Infection control & hygiene.", text: "Household help follows strict hygiene practices (surface disinfection, safe food handling)." },
      ],
      button: "View quality report (PDF)",
    },
    languages: {
      title: "Languages & cultural competence",
      text: "Care works best when people feel understood. Alongside German, our multilingual team speaks 12+ languages, enabling conversations in your mother tongue and culturally sensitive support.",
    },
    team: {
      title: "Meet the people behind your care",
      text: "Good care is human. Meet the qualified nurses, caregivers, and coordinators who support you—see roles, qualifications, and languages spoken.",
      button: "Meet our team",
    },
    where: {
      title: "Where we care",
      text: "We serve Frankfurt and the wider Rhein-Main area. Find your nearest team, local service details, opening hours, and directions.",
      button: "View locations & coverage",
    },
    consultation: {
      title: "Let’s talk through your options",
      text: "Book a free consultation. We’ll review needs and outline options in plain language.",
      button: "Book Consultation",
    },
  },
};

export function getAboutContent(lang) {
  return about[lang];
}
