/**
 * Services page text, German and English, copied from the Figma pages
 * "pc pages german" / "pc pages" (STERN Services Page - Standard PC). Intro,
 * services and consultation: the client's texts of 18 December 2026 (German;
 * English translated). {careName} etc. are filled in by brandText() (config/brands.js).
 */

const services = {
  de: {
    metaTitle: "Unsere Leistungen",
    hero: {
      title: "Unsere Leistungen",
      lead: "Professionelle Pflege. Menschliche Nähe. Ein selbstbestimmtes Leben zu Hause.",
      text: "{theCareName} ist Ihr zuverlässiger Partner für ambulante Alten- und Krankenpflege in {fullTown}. Mit fachlicher Kompetenz, Einfühlungsvermögen und persönlichem Engagement unterstützen wir Sie in Ihrer vertrauten Umgebung. Unsere Leistungen richten sich nach Ihren individuellen Bedürfnissen und haben das Ziel, Ihre Selbstständigkeit zu fördern, Ihre Lebensqualität zu erhalten und Ihre Angehörigen spürbar zu entlasten.",
    },
    howWeCare: {
      title: "Wie wir pflegen",
      lead: "Wir gehen an jede unserer Pflegeleistungen mit derselben Hingabe heran: Wir verbinden fachliche Kompetenz mit echtem Respekt für die Würde, Unabhängigkeit und das Wohlbefinden jedes Einzelnen.",
      button: "Mehr erfahren",
      items: {
        treatmentCare: {
          title: "Medizinische Behandlungspflege (SGB V)",
          text: "Medizinische Versorgung in vertrauter Umgebung. Unser qualifiziertes Pflegeteam übernimmt ärztlich verordnete Maßnahmen wie Medikamentengabe, Injektionen, Wundversorgung, Blutzucker- und Blutdruckmessungen sowie Kompressionstherapie. Dabei arbeiten wir eng mit Ihren behandelnden Ärzten zusammen, um eine bedarfsgerechte Versorgung in Ihrem eigenen Zuhause sicherzustellen.",
        },
        basicCare: {
          title: "Grundpflege: Körperbezogene Pflegemaßnahmen (SGB XI)",
          text: "Mit Einfühlungsvermögen, Respekt und fachlicher Kompetenz unterstützen wir Sie bei der täglichen Körperpflege, beim An- und Auskleiden, bei der Nahrungsaufnahme, bei Toilettengängen sowie bei der Mobilität. Durch eine individuelle und aktivierende Pflege fördern wir Ihre vorhandenen Fähigkeiten und unterstützen Sie dabei, ein möglichst selbstbestimmtes Leben in Ihrem eigenen Zuhause zu führen.",
        },
        homeCare: {
          title: "Pflegerische Betreuung (SGB XI)",
          text: "Mit persönlicher Zuwendung und individueller Begleitung unterstützen wir Sie bei der Gestaltung Ihres Alltags. Unsere Leistungen umfassen die Förderung sozialer Kontakte, gemeinsame Beschäftigungen, Orientierungshilfen und Unterstützung bei der Tagesstrukturierung. Dabei fördern wir Ihr Wohlbefinden, Ihre geistigen Fähigkeiten und Ihre soziale Teilhabe und entlasten gleichzeitig Ihre Angehörigen.",
        },
        domesticHelp: {
          title: "Hauswirtschaftliche Versorgung (SGB XI)",
          text: "Ein gepflegtes Zuhause trägt wesentlich zur Lebensqualität und zum persönlichen Wohlbefinden bei. Wir unterstützen Sie zuverlässig bei der Haushaltsführung, beim Einkaufen, bei der Zubereitung von Mahlzeiten, der Wohnungsreinigung und der Wäschepflege. So erleichtern wir Ihnen den Alltag und unterstützen Sie dabei, möglichst lange selbstständig in Ihrer vertrauten Umgebung zu leben.",
        },
        preventativeCare: {
          title: "Verhinderungspflege (§ 39 SGB XI)",
          text: "Auch pflegende Angehörige benötigen Zeit für Erholung, persönliche Verpflichtungen oder die eigene Gesundheit. Wenn Ihre private Pflegeperson aufgrund von Urlaub, Krankheit oder anderen Gründen vorübergehend verhindert ist, übernehmen wir zuverlässig und einfühlsam Ihre Versorgung. Mit bedarfsgerechter Pflege und individueller Betreuung gewährleisten wir die Kontinuität Ihrer häuslichen Versorgung und schaffen wertvolle Freiräume für Ihre Angehörigen.",
        },
        homeAdaptation: {
          title: "Wohnraumanpassung",
          // Figma has a dash after "pflegegerecht"
          text: "Wir machen Ihr Zuhause pflegegerecht, vom barrierefreien Bad bis zum stufenlosen Eingang. Dabei begleiten wir Sie von der ersten Anfrage über den Zuschussantrag bis zur fertigen Übergabe. Bereits ab Pflegegrad 1 kann die Pflegekasse den Umbau bezuschussen.",
        },
        additionalServices: {
          title: "Zusätzliche Leistungen & Privatservice",
          text: "Ihre individuellen Wünsche gehen für uns über die klassische Pflege hinaus. Mit ergänzenden Serviceleistungen gestalten wir Ihren Alltag angenehmer und bieten Ihnen ein zusätzliches Maß an Komfort, Flexibilität und persönlicher Unterstützung. Ob Freizeitbegleitung, persönliche Besorgungen, Haushaltssonderleistungen oder zusätzliche Betreuungszeiten: Wir richten unser Angebot nach Ihren Bedürfnissen aus. Leistungen, die nicht durch die Kranken- oder Pflegekasse übernommen werden, vereinbaren wir individuell mit Ihnen und rechnen diese transparent auf privater Basis ab.",
        },
      },
    },
    consultation: {
      title: "Pflege- und Sozialberatung",
      lead: "Kompetente Beratung. Individuelle Lösungen. Sicherheit in allen Pflegefragen.",
      text: [
        "Eine Pflegesituation bringt häufig zahlreiche persönliche, organisatorische und finanzielle Fragen mit sich. Wir hören Ihnen zu, analysieren gemeinsam Ihre individuelle Situation und unterstützen Sie dabei, sich im komplexen System der Pflege- und Sozialleistungen zurechtzufinden.",
        "Unser Beratungsangebot umfasst Beratungsbesuche nach § 37 Abs. 3 SGB XI, individuelle Pflegeschulungen nach § 45 SGB XI sowie die Orientierung zu gesetzlichen Leistungsansprüchen, Pflegehilfsmitteln, Finanzierungsmöglichkeiten und der sozialen Absicherung pflegender Angehöriger.",
        "Gemeinsam entwickeln wir bedarfsgerechte Lösungen, unterstützen Sie bei der Organisation Ihrer häuslichen Versorgung und helfen Ihnen, fundierte Entscheidungen für Ihre persönliche Pflegesituation zu treffen.",
      ],
      topics: [
        {
          title: "Beratungsbesuche nach §\u00a037 Abs.\u00a03 SGB\u00a0XI",
          text: "Im Rahmen der gesetzlich vorgesehenen Beratungsbesuche unterstützen wir Pflegebedürftige und ihre pflegenden Angehörigen bei der Sicherstellung und Verbesserung der häuslichen Pflege. Wir beurteilen die individuelle Pflegesituation, geben praktische Empfehlungen, informieren über geeignete Hilfsmittel und zeigen Möglichkeiten zur Entlastung auf. Die Kosten der gesetzlich vorgesehenen Beratungsbesuche werden von der Pflegekasse übernommen.",
        },
        {
          title: "Individuelle Pflegeschulungen nach §\u00a045 SGB\u00a0XI",
          text: "Mit praxisnahen Pflegeschulungen vermitteln wir pflegenden Angehörigen und ehrenamtlichen Pflegepersonen wichtige Kenntnisse und Fähigkeiten für den Pflegealltag. Dazu gehören unter anderem rückenschonende Pflegetechniken, Mobilisation, Körperpflege, der Umgang mit Pflegehilfsmitteln sowie Maßnahmen zur Vermeidung körperlicher und psychischer Überlastung. Die Schulungen können individuell in der vertrauten häuslichen Umgebung stattfinden.",
        },
        {
          title: "Individuelle Pflege- und Sozialberatung",
          text: "Wir unterstützen Sie dabei, sich über Ihre gesetzlichen Leistungsansprüche und sozialen Absicherungsmöglichkeiten zu informieren. Von der Beantragung eines Pflegegrades über die Kombination verschiedener Pflegeleistungen bis hin zur Vereinbarkeit von Pflege, Familie und Beruf begleiten wir Sie bei organisatorischen und sozialrechtlichen Fragestellungen. Bei weiterführendem Beratungsbedarf unterstützen wir Sie dabei, die zuständigen Fach- und Beratungsstellen zu finden.",
        },
      ],
      rightsTitle: "Entdecken Sie Ihre Rechte in der Pflege",
      rightsText: "Erfahren Sie, was für pflegende Angehörige und Pflegebedürftige gilt – von monatlichen Budgets über Freistellungsoptionen bis hin zur sozialen Absicherung.",
      careTaker: "Ich bin pflegender Angehöriger",
      careTakerText: "Entlastungsmöglichkeiten, Pflegeschulungen, soziale Absicherung und Vereinbarkeit von Pflege und Beruf.",
      careReceiver: "Ich bin pflegebedürftig",
      careReceiverText: "Pflegegrade, Leistungsansprüche, Pflegehilfsmittel und individuelle Versorgungsmöglichkeiten.",
      rightsButton: "Meine Ansprüche entdecken",
    },
    banner: {
      title: "Lassen Sie uns über Ihre Optionen sprechen",
      text: "Buchen Sie eine kostenlose Beratung. Wir besprechen Ihre Bedürfnisse und zeigen Ihnen die Möglichkeiten verständlich auf.",
      button: "Beratung buchen",
    },
  },

  en: {
    metaTitle: "Our Services",
    hero: {
      title: "Our Services",
      lead: "Professional care. Human closeness. A self-determined life at home.",
      text: "{careName} is your reliable partner for home nursing and elderly care in {fullTown}. With professional expertise, empathy, and personal commitment, we support you in your familiar surroundings. Our services are guided by your individual needs and aim to strengthen your independence, preserve your quality of life, and noticeably relieve your relatives.",
    },
    howWeCare: {
      title: "How we Care",
      lead: "We approach every care service with the same dedication: combining professional expertise with genuine respect for each person’s dignity, independence, and wellbeing.",
      button: "Read More",
      items: {
        treatmentCare: {
          title: "Medical Treatment Care (SGB V)",
          text: "Medical care in familiar surroundings. Our qualified nursing team carries out physician-prescribed treatments such as giving medication, injections, wound care, blood sugar and blood pressure checks, and compression therapy. We work closely with your doctors to make sure you receive the care you need in your own home.",
        },
        basicCare: {
          title: "Basic Care: Physical Care (SGB XI)",
          text: "With empathy, respect, and professional expertise, we support you with daily personal hygiene, dressing and undressing, eating, using the toilet, and mobility. Through individual, activating care we strengthen the abilities you have and help you lead as self-determined a life as possible in your own home.",
        },
        homeCare: {
          title: "Care and Companionship (SGB XI)",
          text: "With personal attention and individual support, we help you shape your everyday life. Our services include encouraging social contact, shared activities, help with orientation, and support in structuring the day. In this way we promote your wellbeing, your mental abilities, and your social participation, while relieving your relatives.",
        },
        domesticHelp: {
          title: "Household Support (SGB XI)",
          text: "A well-kept home contributes greatly to quality of life and personal wellbeing. We reliably support you with running the household, shopping, preparing meals, cleaning, and laundry. This makes everyday life easier and helps you live independently in your familiar surroundings for as long as possible.",
        },
        preventativeCare: {
          title: "Respite Care (§ 39 SGB XI)",
          text: "Family caregivers also need time to rest, for personal commitments, or for their own health. If your private caregiver is temporarily unavailable because of holidays, illness, or other reasons, we take over your care reliably and with empathy. With care tailored to your needs and individual support, we keep your care at home running without interruption and give your relatives valuable free time.",
        },
        homeAdaptation: {
          title: "Home adaptation",
          text: "We make your home ready for care, from a barrier-free bathroom to a step-free entrance. We support you from your first enquiry and the funding application through to the final handover. Long-term care insurance can subsidise the work from care grade 1.",
        },
        additionalServices: {
          title: "Additional & Private Services",
          text: "For us, your individual wishes go beyond traditional care. Our additional services make your everyday life more pleasant and give you extra comfort, flexibility, and personal support. Whether it’s company for leisure activities, personal errands, special household tasks, or extra hours of support, we shape our offer around your needs. Services not covered by health or long-term care insurance are agreed individually with you and billed transparently on a private basis.",
        },
      },
    },
    consultation: {
      title: "Care and Social Counselling",
      lead: "Expert advice. Individual solutions. Confidence in every question about care.",
      text: [
        "A care situation often raises many personal, organisational, and financial questions. We listen to you, look at your individual situation together, and help you find your way through the complex system of care and social benefits.",
        "Our counselling covers advisory visits under § 37 (3) SGB XI, individual care training under § 45 SGB XI, and guidance on statutory benefits, care aids, funding options, and social security for family caregivers.",
        "Together we develop solutions that fit your needs, support you in organising your care at home, and help you make well-informed decisions for your personal care situation.",
      ],
      topics: [
        {
          title: "Advisory visits under §\u00a037 (3) SGB\u00a0XI",
          text: "As part of the advisory visits required by law, we support people in need of care and their family caregivers in securing and improving care at home. We assess the individual care situation, give practical recommendations, inform you about suitable aids, and show ways to get relief. The cost of the advisory visits required by law is covered by the long-term care insurance fund.",
        },
        {
          title: "Individual care training under §\u00a045 SGB\u00a0XI",
          text: "In hands-on care training, we give family caregivers and volunteer carers important knowledge and skills for everyday care. This includes back-friendly care techniques, mobilisation, personal hygiene, using care aids, and ways to avoid physical and mental overload. The training can take place individually in your familiar home environment.",
        },
        {
          title: "Individual care and social counselling",
          text: "We help you find out about your statutory entitlements and your options for social security. From applying for a care grade and combining different care benefits to balancing care, family, and work, we support you with organisational and social law questions. If you need further advice, we help you find the right specialist and advice centres.",
        },
      ],
      rightsTitle: "Discover your care rights",
      rightsText: "Discover what applies to care takers and care receivers, from monthly budgets to leave options and social insurance.",
      careTaker: "I am a Family Caregiver",
      careTakerText: "Ways to get relief, care training, social security, and balancing care and work.",
      careReceiver: "I am a Care Receiver",
      careReceiverText: "Care grades, entitlements, care aids, and individual care options.",
      rightsButton: "Discover my entitlements",
    },
    banner: {
      title: "Let’s talk through your options",
      text: "Book a free consultation. We’ll review needs and outline options in plain language.",
      button: "Book Consultation",
    },
  },
};

export function getServicesContent(lang) {
  return services[lang];
}
