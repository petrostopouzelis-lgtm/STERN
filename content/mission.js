/**
 * Mission page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Mission Page - Standard PC).
 *
 * Figma has double spaces in several paragraphs (left over from removed
 * styling); they are written as single spaces here. Content issues found in
 * the Figma text are marked "Figma:" and listed in the README.
 */

const mission = {
  de: {
    metaTitle: "Unsere Mission",
    intro: {
      eyebrow: "Unsere Mission",
      title: "Pflege mit Würde, Vertrauen und Mitgefühl.",
      text: "Bei STERN ist es unsere Mission, Menschen in jeder Phase der Pflege mit Respekt und Zuverlässigkeit zu unterstützen. Wir verbinden fachliche Kompetenz mit menschlicher Wärme – denn bei guter Pflege geht es nicht nur um medizinische Leistungen, sondern darum, Sicherheit, Vertrauen und Lebensqualität zu schaffen.",
      highlight: "Wir stehen Familien und Einzelpersonen mit Beratung, Verständnis und verlässlicher Pflege zur Seite – immer abgestimmt auf die persönlichen Bedürfnisse.",
    },
    reliable: {
      title: "Zuverlässiger Pflegedienst in Frankfurt",
      lead: "Als Pflegedienst in Frankfurt unterstützen wir Ihre Angehörigen auf vielfältige Weise. Unsere Mitarbeiter bieten ein breites Spektrum an verschiedenen Dienstleistungen an:",
      services: ["Pflege", "Hauswirtschaft", "Soziale Betreuung", "Altenpflege", "Leistungen für alle Pflegegrade"],
      paragraphs: [
        "Unter Full-Service verstehen wir, dass die Organisation und Abwicklung mit Ihrer Krankenkasse inbegriffen ist und wir Ihnen die bestmögliche Unterstützung bieten. Darüber hinaus sind der Austausch mit Behörden und die Begleitung zu Arztterminen für uns kein Problem und eine Selbstverständlichkeit.",
        "Das Leitbild unseres Pflegedienstes besagt eindeutig, dass ein unabhängiges Leben unsere oberste Priorität ist, auch bei Pflegebedürftigkeit. Daher ist ein respektvoller Umgang mit Patienten und die Berücksichtigung ihrer Wünsche entscheidend für einen selbstbestimmten Alltag. In diesem Zusammenhang bieten wir regelmäßige Schulungen und Weiterbildungskurse an, um unsere Fähigkeiten zu erweitern.",
      ],
      highlight: "Diese Expertise wird jeden Tag in der häuslichen Pflege und in allen anderen Bereichen angewendet.",
    },
    dignity: {
      title: "Ein selbstbestimmtes und würdevolles Leben",
      lead: "Ein aktiver, inspirierter und unabhängiger Lebensstil kann Ihnen helfen, sich gesund und jung zu fühlen.",
      text: "Wir glauben auch, dass Sie im Alter eine Wahl und ein Mitspracherecht haben sollten, wie und wo Sie leben möchten. Auch wenn altersbedingte Einschränkungen, eine Behinderung, eine chronische Erkrankung oder kognitive Schwierigkeiten es dem Einzelnen erschweren, sich zu Hause selbst zu versorgen, ist ein selbstbestimmtes und vor allem würdevolles Leben dennoch möglich.",
      paragraphs: [
        // Figma: "Wiesbaden" (text from another location's site)
        "Der Ambulante Pflegedienst Wiesbaden wird von unserem leidenschaftlichen Engagement angetrieben, Menschen in Not zu höchstmöglicher Lebensqualität zu verhelfen. Wir verstehen, dass Pflegebedürftigkeit zu einer großen Veränderung in Ihrem Leben führt – egal, ob Sie selbst oder ein geliebter Mensch betroffen sind. Hilfe anzunehmen kann bedeuten, ein Stück Privatsphäre aufzugeben und sich an neue Abläufe anpassen zu müssen. Für uns erstreckt sich Würde auch darauf, wie Menschen behandelt werden. Deshalb begegnen wir unseren Klienten stets mit Respekt vor ihrer Person und ihrer Privatsphäre. Wir glauben, dass Mitgefühl es uns ermöglicht, eine Verbindung zu anderen aufzubauen und für sie zu sorgen. Dabei ist es uns wichtig, die Bedürfnisse des ganzen Menschen zu unterstützen – geistig, körperlich, sozial und emotional.",
        "Wir setzen uns dafür ein, die individuellen Bedürfnisse jedes Klienten durch eine Vielzahl von Pflegeoptionen zu erfüllen.",
      ],
    },
    support: {
      // Figma: this title is English on the German page too (no translation yet)
      title: "We offer you support for a self-determined life in old age",
      titleLang: "en",
      items: [
        { title: "Unser Leitbild", text: "„Jeder neue Tag ist ein Versprechen, dass alles möglich ist“ WK Hetkamp" },
        { title: "Ihr Wohlbefinden liegt uns sehr am Herzen", text: "Unser gesamtes Team verfolgt einen hohen Pflegestandard, denn neben Fürsorge und Herzlichkeit ist uns die professionelle Durchführung aller notwendigen Pflegemaßnahmen ein besonderes Anliegen." },
        { title: "Wir möchten Ihre körperlichen und geistigen Fähigkeiten so lange wie möglich erhalten und aktivieren", text: "Zu diesem Zweck bieten wir spezielle aktivierende Pflegemaßnahmen wie Gedächtnis- und Bewegungstraining an, die Ihnen helfen, ein selbstbestimmtes Leben im Alter zu führen. Gerne informieren wir Sie im Rahmen eines Beratungsgesprächs näher!" },
        { title: "Patientengerechte und professionelle Pflege", text: "Wir betrachten die körperlichen und geistigen Veränderungen der uns anvertrauten Personen niemals isoliert, sondern beziehen sie stets auf deren persönliche Biografie und Lebensumstände. So entsteht ein Vertrauensverhältnis zwischen der Pflegekraft, dem Patienten und seinen Angehörigen." },
        { title: "Kontinuierliche Fort- und Weiterbildungsmaßnahmen", text: "Auf diese Weise sichern wir eine gleichbleibend hohe Pflegequalität für unsere Patienten." },
        // Figma: names the Medicare Group; check this is right for STERN
        { title: "Pflegedienstleistungen seit über 20 Jahren", text: "Als Teil der renommierten Medicare-Gruppe, die seit über zwei Jahrzehnten Pflegedienstleistungen in Deutschland erbringt, unterliegen unsere Pflegedienste einer ständigen Qualitätskontrolle." },
        { title: "Wir schätzen und fördern kulturelle Vielfalt", text: "Unsere Fachkräfte sprechen mehr als zwölf Sprachen, sodass Ihre Angehörigen mit uns in ihrer Muttersprache kommunizieren können." },
      ],
    },
    overview: {
      title: "Übersicht der individuellen Pflegeleistungen für Frankfurt",
      generalCare: {
        title: "Allgemeine Pflege",
        text: "Warum eine Person Pflege benötigt, hängt oft von vielen Faktoren ab oder ist schlicht auf das Alter oder körperliche Einschränkungen zurückzuführen. Dies erschwert bestimmte Aktivitäten oder macht deren Durchführung sogar unmöglich. Eine Pflegekraft ist eine unschätzbare Hilfe bei der Unterstützung und Pflege.",
      },
      mobileNursing: {
        title: "Ambulanter Pflegedienst",
        text: "Wir bieten pflegerische und medizinische Grundversorgung auf ambulanter Basis für Ihre Angehörigen. Eine Pflegekraft kommt zu regelmäßigen Zeiten vorbei und kümmert sich um alle wichtigen Aufgaben, von der Verabreichung von Medikamenten bis hin zum Umkleiden.",
      },
      homeCare: {
        title: "Häusliche Pflege",
        text: "Alle anfallenden Arbeiten im Haushalt sind in der Pflege inbegriffen, vom Einkaufen über das Zubereiten von Mahlzeiten bis hin zum Reinigen der Wohnung. Das entlastet Sie als Angehörigen und gibt allen Beteiligten ein Gefühl von Sicherheit und Zuverlässigkeit. So bleibt Ihnen mehr Zeit, sich auf Ihre eigenen Aufgaben zu konzentrieren.",
      },
      careAdvice: {
        title: "Pflegeberatung",
        text: "Unabhängig davon, ob Sie bereits Erfahrung mit pflegebedürftigen Menschen haben oder nicht, beraten wir Sie bei allen Fragen und Problemen, um die bestmögliche Versorgung zu gewährleisten. Vereinbaren Sie einfach einen Termin mit einer unserer erfahrenen Pflegekräfte hier in Frankfurt am Main.",
      },
    },
    consultation: {
      title: "Lassen Sie uns über Ihre Optionen sprechen",
      text: "Vereinbaren Sie eine kostenlose Beratung. Wir besprechen den Bedarf und erläutern die Optionen in verständlicher Sprache.",
      button: "Beratung buchen",
    },
  },

  en: {
    metaTitle: "Our Mission",
    intro: {
      eyebrow: "Our Mission",
      title: "Care with dignity, trust, and compassion.",
      text: "At STERN, our mission is to support people in every stage of care with respect and reliability. We combine professional expertise with human warmth—because good care is not only about medical services, but about creating safety, confidence, and quality of life.",
      highlight: "We stand by families and individuals with guidance, understanding, and dependable care—always tailored to personal needs.",
    },
    reliable: {
      title: "Reliable nursing service in Frankfurt",
      lead: "As a care service in Frankfurt, we support your loved ones in many ways. Our staff offers a wide range of different services:",
      services: ["Nursing", "Housekeeping", "Social care", "Senior care", "Service for all levels of care"],
      paragraphs: [
        "By full service, we mean that the organization and processing with your health insurance is included, and we provide you with the best possible support. Furthermore, liaising with authorities and accompanying you to doctor's appointments are no problem for us and are a matter of course.",
        "The mission statement of our nursing service clearly states that independent living is our top priority, even when receiving care. Therefore, treating patients with respect and taking their wishes into account is crucial for a self-determined daily life. In this regard, we offer regular training and continuing education courses to expand our skills.",
      ],
      highlight: "This expertise is applied every day in home care and in all other areas.",
    },
    dignity: {
      title: "A self-determined and dignified life",
      lead: "An active, inspired, and independent lifestyle can help you feel healthy and young.",
      text: "We also believe that you should have a choice and a say in how and where you want to live in old age. While limitations of age, a disability, a chronic illness, or cognitive difficulties make it difficult for individuals to care for themselves at home, a self-determined and, above all, dignified life is still possible.",
      paragraphs: [
        // Figma: "Wiesbaden" (text from another location's site)
        "The Wiesbaden Mobile Care Service is driven by our passionate commitment to helping those in need achieve the highest quality of life. We understand that needing care leads to a major change in your life—whether you or a loved one are affected. Accepting help may mean giving up some of your privacy and having to adapt to new routines. For us, dignity also extends to how people are treated. That's why we always treat our clients with respect for their person and their privacy. We believe that compassion allows us to connect with and care for others. In doing so, it is important to us to support the needs of the whole person—mentally, physically, socially, and emotionally.",
        "We are committed to meeting the unique needs of each client through a variety of care options.",
      ],
    },
    support: {
      title: "We offer you support for a self-determined life in old age",
      titleLang: null,
      items: [
        { title: "Our mission statement", text: "“Every new day is a promise that everything is possible” WK Hetkamp" },
        { title: "Your well-being is very important to us", text: "Our entire team pursues a high standard of care, because in addition to caring and cordiality, the professional execution of all necessary care measures is particularly important to us." },
        { title: "We want to maintain and activate your physical and mental skills for as long as possible", text: "To this end, we offer special activating care measures such as memory and movement training, which will help you lead an independent life in old age. We would be happy to provide you with further information during a consultation!" },
        { title: "Patient-oriented and professional care", text: "We never view the physical and mental changes of those entrusted to our care in isolation, but rather relate them to their personal biography and living circumstances. This creates a relationship of trust between the caregiver, the patient, and their families." },
        { title: "Continuous training and continuing education measures", text: "In this way, we ensure a consistently high quality of care for our patients." },
        // Figma: names the Medicare Group; check this is right for STERN
        { title: "Nursing services for over 20 years", text: "As part of the renowned Medicare Group, which has been providing nursing services in Germany for over two decades, our nursing services are subject to constant quality control." },
        { title: "We value and promote cultural diversity", text: "Our professional staff speak more than twelve languages so your loved ones can communicate with us in their native language." },
      ],
    },
    overview: {
      title: "Overview of the individual care services for Frankfurt",
      generalCare: {
        title: "General Care",
        text: "Why a person needs care often depends on many factors, or is simply due to age or physical limitations. This makes certain activities more difficult or even impossible to perform. A caregiver is invaluable in providing support and care.",
      },
      mobileNursing: {
        title: "Mobile nursing service",
        text: "We provide nursing and basic medical care on an outpatient basis for your loved ones. A nurse visits at regular times and takes care of all important tasks, from administering medication to changing clothes.",
      },
      homeCare: {
        title: "Home Care",
        text: "All household chores are included in the care, from shopping to preparing meals to cleaning the apartment. This relieves the burden on you as a family member and gives everyone involved a sense of security and reliability. This leaves you with more time to focus on your own tasks.",
      },
      careAdvice: {
        title: "Care Advice",
        text: "Regardless of whether you have experience with people in need of care or not, we will advise you on all your questions and problems to ensure the best possible care. Simply schedule an appointment with one of our expert caregivers here in Frankfurt am Main.",
      },
    },
    consultation: {
      title: "Let’s talk through your options",
      text: "Book a free consultation. We’ll review needs and outline options in plain language.",
      button: "Book Consultation",
    },
  },
};

export function getMissionContent(lang) {
  return mission[lang];
}
