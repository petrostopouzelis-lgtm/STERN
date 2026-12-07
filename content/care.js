/**
 * "Care for myself" and "Care for a loved one" pages, German and English,
 * copied from the Figma pages "pc pages german" / "pc pages"
 * (STERN Care For Myself Page / Care For A Loved One Page - Standard PC).
 *
 * topics: the two accordion columns, left column first. Figma uses the same
 * accordion texts on both pages (written to the person receiving care), so the
 * loved-one page reuses them.
 */

const care = {
  myself: {
    de: {
      metaTitle: "Pflege für mich",
      intro: {
        eyebrow: "Ressourcen",
        title: "Ich suche Pflege für mich selbst",
        // Figma: "das Heft des Handlens" (typo, fixed)
        text: "Zu Hause zu leben sollte sich natürlich anfühlen – und nicht so, als würden Papierkram und neue Routinen Ihr Leben bestimmen. Die Rolle von {company} ist einfach: Ihnen genau die richtige Unterstützung zu bieten – präzise dort, wo sie einen Unterschied macht, während Sie selbst das Heft des Handelns in der Hand behalten. Wir konzentrieren uns auf die alltäglichen Momente, die einen Tag zu Ihrem Tag machen: Sicher aufstehen, sich frisch und wohl fühlen, gut essen, den Haushalt im Griff haben, Medikamente pünktlich einnehmen und jemanden an der Tür zu wissen, den Sie kennen und dem Sie vertrauen, wenn es an der Zeit ist.",
      },
      begin: {
        title: "Wie wir beginnen: Ruhig und gründlich",
        text: "Zuerst hören wir zu. Eine Pflegefachkraft besucht Sie zu Hause, lernt Ihre Gewohnheiten kennen, prüft, was bereits gut funktioniert, und hält fest, wo es schwieriger wird. Gemeinsam verwandeln wir dieses Gespräch in einen Plan, der zu Ihrem Lebensrhythmus passt: Was ist täglich zu tun, was wöchentlich, und was überprüfen wir nach ein paar Besuchen gemeinsam. Wenn Ihr Arzt bestimmte behandlungspflegerische Aufgaben verordnet hat, koordinieren wir auch diese – damit sich alles wie ein einziger, stimmiger Plan anfühlt und nicht wie fünf verschiedene.",
      },
      topics: [
        [
          {
            title: "Körperbezogene Pflege, mit Würde durchgeführt",
            text: "Wir unterstützen Sie beim Baden, Ankleiden, bei der Mund- und Körperpflege, bei der Mobilität und beim Positionswechsel, bei Kontinenzfragen sowie bei der Sturzprophylaxe. Das Ziel ist nicht, Ihnen alles abzunehmen – sondern die Phasen des Tages zu stabilisieren, die Sie Energie oder Selbstvertrauen kosten, und das zu bewahren, was Sie weiterhin selbst tun möchten. Wir schlagen kleine Anpassungen vor (Haltegriffe, Stuhlhöhe, ein sicherer Weg durch den Flur), die den Alltag erleichtern, ohne das zu verändern, was Sie ausmacht.",
          },
          {
            title: "Häusliche Krankenpflege, nahtlos und professionell",
            text: "Auf ärztliche Verordnung übernehmen wir die medizinische Behandlungspflege: Wundversorgung, Injektionen, das Richten und Verabreichen von Medikamenten, Blutzuckermessungen, Katheter- und Stomapflege, Sondenernährung sowie das Überwachen der Vitalwerte. Wir führen eine lückenlose Dokumentation, kommunizieren Veränderungen frühzeitig und stimmen uns mit Ihrem Hausarzt sowie Therapeuten ab – damit Informationen schnell fließen und Sie sich nicht wiederholen müssen.",
          },
          {
            title: "Den Haushalt im Griff behalten",
            text: "Eine aufgeräumte Küche, saubere Wäsche, ein gefüllter Kühlschrank – das ist kein Luxus. Es ist das Fundament für Wohlbefinden. Wir kümmern uns um den Einkauf, die Zubereitung von Mahlzeiten, leichte Reinigungsarbeiten und die Wäsche – ganz nach Ihren Wünschen. Ob Sie gerne gemeinsam kochen oder fertige Mahlzeiten bevorzugen: Wir passen uns an. Wenn es eine ganz bestimmte Tasse braucht, damit der Morgenkaffee auch wirklich Ihr Morgenkaffee ist, sorgen wir dafür, dass sie bereitsteht.",
          },
          {
            title: "Gedächtnis, Orientierung und Gesellschaft",
            text: "Für Menschen, die mit Vergesslichkeit oder kognitiven Veränderungen leben, bieten wir eine ruhige, strukturierte Unterstützung: sanfte Erinnerungen, Orientierungshilfen im Alltag, sichere Spaziergänge, Gespräche und sinnvolle Beschäftigungen. Wir nutzen eine klare Sprache und vertraute Anker (dieselben Gesichter, gewohnte Abläufe, gleiche Zeitfenster), um Stress zu reduzieren und das Selbstvertrauen zu stärken.",
          },
        ],
        [
          {
            title: "Nach einem Krankenhausaufenthalt",
            text: "Wir helfen beim Übergang zurück nach Hause: Wir bestellen Medikamente und Pflegehilfsmittel, etablieren sichere Routinen, überprüfen das Wohnumfeld und begleiten Sie in den ersten, kritischen Tagen besonders aufmerksam. Wenn sich Ihre Ziele ändern – sei es mehr Physiotherapie, ein anderer Rhythmus beim Verbandswechsel oder eine neue Ernährungsform –, passen wir den Plan umgehend an.",
          },
          {
            title: "Wie sich Besuche anfühlen – planbar, respektvoll, pünktlich",
            text: "Sie lernen ein kleines, festes Team kennen. Die Zeitfenster für unsere Besuche werden im Vorfeld vereinbart, und wir rufen an, falls sich etwas verschiebt. Ihre persönlichen Vorlieben sind in Ihrer Pflegeakte hinterlegt (z. B. „Duschen vor dem Frühstück“, „Körperlotion mit Lavendelduft“ oder „zweimal den Flur entlanggehen vor dem Hinsetzen“). Wir räumen auf, während wir da sind, hinterlassen gut lesbare Notizen und drängen niemals zur Eile, wenn ein wichtiges Gespräch ansteht.",
          },
          {
            title: "Kommunikation, die den Aufwand minimiert",
            text: "Ein fester Ansprechpartner koordiniert Ihren Pflegeplan. Mit Ihrem Einverständnis halten wir auch Ihre Familie oder eine Vertrauensperson auf dem Laufenden. Änderungen bei den Medikamenten, Therapietermine und neue Empfehlungen halten wir schriftlich fest, damit alle Beteiligten immer auf demselben Stand sind.",
          },
          {
            title: "Anpassung an Veränderungen im Leben",
            text: "Bedürfnisse sind nicht in Stein gemeißelt – Pflegepläne sollten es auch nicht sein. Wir vereinbaren regelmäßige Abstimmungen, passen die Anzahl der Besuche flexibel an und helfen Ihnen bei der Vorbereitung auf Erst- oder Höherstufungsbegutachtungen, damit die Unterstützung immer perfekt zu Ihrem echten Leben passt.",
          },
        ],
      ],
      privacy: {
        title: "Privatsphäre, Respekt und kulturelle Passung",
        text: "Pflege findet in Ihrem Zuhause statt – nach Ihren Regeln. Wir achten strikt auf Ihre Privatsphäre, berücksichtigen Ihre Wünsche bezüglich der Pflegekräfte, wann immer möglich (einschließlich Sprache und Geschlecht), und handhaben die Dokumentation so, dass sensible Informationen absolut sicher bleiben.",
      },
      careLevel: {
        title: "Welchen Pflegegrad brauche ich?",
        text: "Wenn Sie sich entscheiden, einen Pflegegrad zu beantragen, begutachtet eine unabhängige Prüfung Ihre alltäglichen Fähigkeiten: Mobilität, Kommunikation und Kognition, Verhalten, Selbstversorgung, Umgang mit krankheitsbedingten Anforderungen sowie die Gestaltung des Alltagslebens und sozialer Kontakte. Das Ergebnis (Pflegegrad 1–5) entscheidet darüber, welche Arten von Hilfen zu Hause übernommen werden können. Von professionellen Pflegeeinsätzen bis hin zu anerkannten Alltagsunterstützungen – wir bereiten Sie auf die Begutachtung vor, begleiten Sie auf Wunsch und übersetzen die Entscheidung anschließend in einen einfachen Plan, der zu Ihrem Alltag passt.",
        button: "Pflegeleistungen entdecken",
      },
      rights: {
        title: "Entdecken Sie Ihre Rechte in der Pflege",
        text: "Sie haben oft mehr Optionen, als Ihnen bewusst ist: Kostenübernahme für professionelle Pflege in Ihrem Zuhause, Unterstützung zur Entlastung bei alltäglichen Aufgaben, anerkannte Entlastungsleistungen, Hilfsmittel und Pflegeverbrauchsmaterialien, Wohnraumanpassungen sowie zugelassene digitale Pflegeanwendungen. Wir erklären Ihnen genau, was auf Ihre Situation zutrifft, übernehmen die nötigen Schritte und halten den Prozess für Sie klar und überschaubar.",
        button: "Mehr erfahren",
      },
      banner: {
        title: "Lassen Sie uns über Ihre Optionen sprechen",
        text: "Buchen Sie eine kostenlose Beratung. Wir besprechen Ihre Bedürfnisse und zeigen Ihnen die Möglichkeiten verständlich auf.",
        button: "Beratung buchen",
      },
    },

    en: {
      metaTitle: "Care for Myself",
      intro: {
        eyebrow: "Resources",
        title: "I’m Looking for Care for Myself",
        text: "Staying at home should feel natural, not like paperwork and new routines taking over your life. {company}’s role is simple: give you just the right help, exactly where it makes a difference, and keep you in the driver’s seat. We focus on the ordinary moments that make a day feel like your day. Getting up safely, feeling fresh and comfortable, eating well, keeping the house steady, taking medicine on time, and having someone you know and trust at the door when it’s time.",
      },
      begin: {
        title: "How we begin: quietly and thoroughly",
        text: "First, we listen. A nurse visits you at home, learns your routines, checks what already works, and notes the spots that are getting difficult. Together, we turn that conversation into a plan that fits your rhythm: what to do daily, what to do weekly, and what we’ll review after a few visits. If your doctor has prescribed specific nursing tasks, we coordinate those too so everything feels like one plan, not five different ones.",
      },
      topics: [
        [
          {
            title: "Personal care, done with dignity",
            text: "We support bathing, dressing, oral care, skincare, mobility and transfers, continence, and fall prevention. The goal isn’t to “take over”—it’s to steady the parts of the day that cost you energy or confidence, and protect the things you want to keep doing yourself. We’ll suggest small adaptations (grab points, chair height, a safer route through the hallway) that make daily life smoother without changing who you are.",
          },
          {
            title: "Nursing care at home, seamless and professional",
            text: "When ordered by your doctor, we provide wound care, injections, medication setup and administration, blood sugar checks, catheter and stoma care, tube feeding, and vital-sign monitoring. We keep clear records, report changes early, and coordinate with your GP and therapists so information moves quickly and you don’t have to repeat yourself.",
          },
          {
            title: "Keeping the household steady",
            text: "A tidy kitchen, clean laundry, a stocked fridge—these are not luxuries. They are the backdrop of wellbeing. We handle shopping, meal preparation, light cleaning, and laundry according to your preferences. If you like to cook together or prefer meals ready to heat, we adapt. If a certain mug makes morning coffee morning coffee, we make sure it’s there.",
          },
          {
            title: "Memory, orientation, and companionship",
            text: "For people living with forgetfulness or cognitive change, we offer calm, structured support: gentle reminders, cueing for routines, safe walks, conversation, and meaningful activities. We use clear language and familiar anchors (same faces, same sequence, same time window) to reduce stress and keep confidence high.",
          },
        ],
        [
          {
            title: "After a hospital stay",
            text: "We help with the transition home: ordering medications and supplies, setting safe routines, checking the home layout, and watching closely during those first critical days. If goals change—more physiotherapy, different dressing schedule, a new diet—we adapt the plan immediately.",
          },
          {
            title: "How visits feel—predictable, respectful, on time",
            text: "You’ll meet a small, consistent team. Visit windows are agreed in advance, and we call if anything shifts. Your preferences live in your care file (e.g., “shower before breakfast,” “lotion with lavender,” “walk the hallway twice before sitting”). We tidy as we go, leave notes you can actually read, and never rush conversation that matters.",
          },
          {
            title: "Communication that reduces effort",
            text: "One point of contact coordinates your plan. We update your family or trusted contact with your permission. Medication changes, therapy appointments, and new recommendations are captured in writing so everyone is on the same page.",
          },
          {
            title: "Adjusting as life changes",
            text: "Needs aren’t fixed; plans shouldn’t be either. We schedule check-ins, add or reduce visits as needed, and help you prepare for assessments or re-assessments so the support around you always matches real life.",
          },
        ],
      ],
      privacy: {
        title: "Privacy, respect, and cultural fit",
        text: "Care happens in your home, your rules. We observe privacy carefully, match caregiver preferences when possible (including language and gender), and handle documentation so that sensitive information stays secure.",
      },
      careLevel: {
        title: "What care level do I need?",
        text: "If you decide to apply for a care level (Pflegegrad), an independent assessment looks at everyday abilities—mobility, communication and thinking, behavior, self-care, managing health tasks, and daily life/social participation. The result (Grades 1–5) unlocks which kinds of help can be covered at home, from professional nursing visits to recognized everyday support. We prepare you for the assessment, accompany you if desired, and then translate the decision into a simple plan that fits your day.",
        button: "Explore Care Services",
      },
      rights: {
        title: "Discover Your Care Rights",
        text: "You may have more options than you realize: coverage for professional care in your home, support that lightens everyday tasks, recognized respite solutions, assistive devices and consumable supplies, home adaptations, and approved digital tools. We explain what applies to your situation, handle the steps, and keep the process clear and manageable.",
        button: "Read More",
      },
      banner: {
        title: "Let’s talk through your options",
        text: "Book a free consultation. We’ll review needs and outline options in plain language.",
        button: "Book Consultation",
      },
    },
  },
};

care.lovedOne = {
  de: {
    metaTitle: "Pflege für Angehörige",
    intro: {
      eyebrow: "Ressourcen",
      title: "Ich suche Pflege für einen Angehörigen",
      // Figma repeats this paragraph twice in one text box (shown once)
      text: "Einen geliebten Menschen zu pflegen, ist eine sinnvolle Aufgabe – aber sie kann auch sehr belastend sein. Unsere Rolle bei {company} ist es, den Alltag zu entlasten, damit Ihre Beziehung wieder aufatmen kann. Wir kommen zu Ihrem Angehörigen nach Hause, helfen dort, wo es schwierig wird, und legen den Fokus auf das, was ihm oder ihr weiterhin Freude bereitet. Sie erhalten einen zuverlässigen Partner an Ihrer Seite; Ihr Angehöriger erfährt eine beständige, respektvolle Unterstützung. Niemand sollte diesen Weg alleine gehen müssen.",
    },
    begin: {
      title: "Wie wir beginnen: Wir hören Ihnen beiden zu",
      text: "Wir beginnen mit einem ruhigen Gespräch bei Ihnen zu Hause. Wir fragen nach alltäglichen Abläufen, nach Dingen, die gut funktionieren, und Bereichen, in denen sich Belastungen einschleichen – sei es Mobilität, Körperpflege, Ernährung, Medikamente, Gedächtnis, Stimmung oder Sicherheit. Gemeinsam entwerfen wir einen Plan, der die Selbstständigkeit Ihres Angehörigen unterstützt und gleichzeitig Ihr Leben spürbar entlastet. Wenn der Arzt bestimmte behandlungspflegerische Aufgaben verordnet hat, integrieren wir diese von Tag eins an, sodass alles nahtlos aufeinander abgestimmt ist.",
    },
    topics: care.myself.de.topics,
    privacy: {
      title: "Privatsphäre, Einverständnis und kulturelle Passung",
      text: "Pflege findet im Zuhause Ihres Angehörigen statt. Wir richten uns nach seinen und Ihren Wünschen, berücksichtigen bei der Auswahl der Pflegekräfte nach Möglichkeit persönliche Kriterien (wie Sprache und Geschlecht) und gehen diskret mit der Dokumentation um.",
    },
    careLevel: {
      title: "Welchen Pflegegrad braucht Ihr Angehöriger?",
      text: "Wenn Sie sich entscheiden, einen Pflegegrad zu beantragen, begutachtet eine unabhängige Prüfung die alltäglichen Fähigkeiten: Mobilität, Kommunikation und Kognition, Verhalten, Selbstversorgung, Umgang mit krankheitsbedingten Anforderungen sowie die Gestaltung des Alltagslebens und sozialer Kontakte. Das Ergebnis (Pflegegrad 1–5) entscheidet darüber, welche Arten von Hilfen zu Hause übernommen werden können. Von professionellen Pflegeeinsätzen bis hin zu anerkannter Alltagsunterstützung – wir können Ihnen bei der Vorbereitung helfen, sind auf Wunsch beim Termin dabei und übersetzen die Entscheidung anschließend in einen einfachen Plan, der zum echten Leben passt.",
      button: "Pflegeleistungen entdecken",
    },
    rights: {
      title: "Entdecken Sie Ihre Rechte in der Pflege",
      text: "Familien haben oft mehr Optionen, als ihnen bewusst ist: Kostenübernahme für professionelle Pflegeeinsätze, anerkannte Alltagsunterstützung, Verhinderungs- und Kurzzeitpflege, Hilfsmittel und Pflegeverbrauchsmaterialien, Wohnraumanpassungen sowie zugelassene digitale Pflegeanwendungen. Wir erklären Ihnen genau, was auf Ihre Situation zutrifft, koordinieren die einzelnen Schritte und halten den Prozess übersichtlich – damit Hilfe ohne bürokratischen Kampf ankommt.",
      button: "Mehr erfahren",
    },
    banner: care.myself.de.banner,
  },

  en: {
    metaTitle: "Care for a Loved One",
    intro: {
      eyebrow: "Resources",
      title: "I’m Looking for Care for a Loved One",
      // Figma: last sentence without a full stop (added)
      text: "Caring for someone you love is meaningful—and it can be a lot. Our role at {company} is to steady the day so your relationship can breathe again. We come to your loved one’s home, help with what’s becoming difficult, and keep the focus on what still brings them joy. You get a reliable partner; they get consistent, respectful support. Nobody should have to navigate this alone.",
    },
    begin: {
      title: "How we begin: listening to both of you",
      text: "We start with a calm conversation at home. We ask about routines, what’s working, and where strain is creeping in—mobility, personal care, meals, medications, memory, mood, safety. Together we sketch a plan that supports your loved one’s independence while making life more sustainable for you. If a doctor has prescribed specific nursing tasks, we integrate those from day one so everything feels coordinated.",
    },
    topics: care.myself.en.topics,
    privacy: {
      title: "Privacy, consent, and cultural fit",
      text: "Care happens in your loved one’s home. We follow their preferences and yours, match caregiver attributes when possible (including language and gender), and handle documentation discreetly.",
    },
    careLevel: {
      title: "What care level do they need?",
      text: "If you choose to apply for a care level (Pflegegrad), an independent assessment looks at everyday abilities—mobility, communication and thinking, behavior, self-care, managing health-related tasks, and daily life/social participation. The result (Grades 1–5) determines what types of help can be covered at home, from professional nursing visits to recognized everyday support. We can help you prepare, be present if desired, and then translate the decision into a simple plan that fits real life.",
      button: "Explore Care Services",
    },
    rights: {
      title: "Discover Your Care Rights",
      text: "Families often have more options than they realize: coverage for professional visits, recognized everyday support, respite and short-term solutions, assistive devices and consumable supplies, home adaptations, and approved digital tools. We explain what applies in your situation, coordinate the steps, and keep the process clear—so help arrives without a battle.",
      button: "Read More",
    },
    banner: care.myself.en.banner,
  },
};

export function getCareContent(page, lang) {
  return care[page][lang];
}
