/**
 * The jobs and internships (trainings) the client sent on 18 December 2026,
 * German and English (the English is our translation). They fill the store the
 * first time (data/jobs.json, data/internships.json; hosting/admin/install.php)
 * and are edited in /admin from then on.
 *
 * One slug for both languages: /karriere/<slug>, /en/careers/<slug>. Jobs and
 * internships share that address, so a slug may only be used once among both.
 * body: rich text (lib/rich-text.js). The photos are ones the site already has.
 */

const date = "2026-12-18";

const contact = {
  name: { de: "Herr Selim Arslan", en: "Mr. Selim Arslan" },
  mobile: { label: "01522 6881405", href: "tel:+4915226881405" },
  email: "bewerbung@pflegedienst-stern.de",
};

export const seedJobs = [
  {
    slug: "pflegefachkraft",
    image: "/images/careers/job-nurse.jpg",
    date,
    contact,
    de: {
      title: "Pflegefachkraft (m/w/d), Ambulante Pflege",
      excerpt: "Deine Fachkompetenz. Deine Leidenschaft. Deine Zukunft bei uns.",
      body: `- ==Standort:== Frankfurt am Main

Du möchtest deine pflegerische Fachkompetenz in einem modernen, wertschätzenden Arbeitsumfeld einbringen und Menschen ein selbstbestimmtes Leben in ihrem eigenen Zuhause ermöglichen?

Beim Pflegedienst Stern verbinden wir professionelle Pflege mit Menschlichkeit, Verantwortung und persönlicher Zuwendung. Wir suchen engagierte Pflegefachkräfte, die gemeinsam mit uns die Qualität der ambulanten Pflege sichern und weiterentwickeln möchten.

## Dein Profil

- Abgeschlossene und staatlich anerkannte Ausbildung als Pflegefachfrau/-mann, Altenpfleger/in, Gesundheits- und Krankenpfleger/in oder eine gleichwertige anerkannte Berufsqualifikation
- Berufserfahrung in der ambulanten oder stationären Pflege ist wünschenswert
- Ausgeprägte pflegerische und soziale Kompetenz
- Selbstständige, strukturierte und verantwortungsbewusste Arbeitsweise
- Einfühlungsvermögen und respektvoller Umgang mit Patienten und Angehörigen
- Teamfähigkeit und interkulturelle Kompetenz
- Bereitschaft zur kontinuierlichen fachlichen und persönlichen Weiterentwicklung
- Ausreichende Deutschkenntnisse für eine sichere Kommunikation und Pflegedokumentation

## Deine Aufgaben

- Eigenverantwortliche Durchführung einer individuellen, bedarfsgerechten und aktivierenden Pflege
- Durchführung ärztlich verordneter medizinischer Behandlungspflege nach SGB V
- Durchführung körperbezogener Pflegemaßnahmen nach SGB XI
- Erhebung und Feststellung des individuellen Pflegebedarfs
- Planung, Organisation, Gestaltung und Steuerung des Pflegeprozesses
- Evaluation, Analyse, Sicherung und Weiterentwicklung der Pflegequalität
- Fachliche Einschätzung des Gesundheitszustandes und frühzeitiges Erkennen pflegerelevanter Veränderungen
- Durchführung und Überwachung pflegerischer Prophylaxen
- Fachgerechte Medikamentengabe, Wundversorgung und weitere medizinisch-pflegerische Maßnahmen entsprechend deiner Qualifikation
- Fachgerechte Führung und Aktualisierung der Pflegedokumentation
- Beratung und Anleitung von Patienten und pflegenden Angehörigen
- Durchführung von Beratungsbesuchen nach § 37 Abs. 3 SGB XI bei entsprechender Eignung und Beauftragung
- Fachliche Anleitung und Unterstützung von Pflegefachassistenz- und Pflegehilfskräften
- Verantwortungsbewusste Aufgabenübertragung und Überwachung delegierter Pflegemaßnahmen
- Interdisziplinäre Zusammenarbeit mit Ärzten, Therapeuten, Apotheken und weiteren Kooperationspartnern
- Mitwirkung beim Überleitungs- und Versorgungsmanagement
- Umsetzung und Weiterentwicklung unserer Qualitäts-, Hygiene- und Sicherheitsstandards

## Was wir dir bieten

- Einen zukunftsorientierten Arbeitsplatz mit verantwortungsvollen und abwechslungsreichen Aufgaben
- Eine strukturierte und persönliche Einarbeitung
- Ein familiäres, multikulturelles und wertschätzendes Arbeitsumfeld
- Regelmäßige interne Schulungen und praxisorientierte Fortbildungen
- Deutschkurse zur sprachlichen und beruflichen Weiterentwicklung
- Einblicke in verschiedene Fach- und Versorgungsbereiche der Pflege
- Individuelle berufliche Entwicklungsmöglichkeiten
- Möglichkeiten zur Übernahme zusätzlicher Fach- und Verantwortungsbereiche
- Fitnesskurse über unsere Kooperationspartner
- Regelmäßige Mitarbeiter-Goodies und kleine Aufmerksamkeiten
- Gemeinsame Sommerfeste, Winterfeiern und Teamevents
- Raum für eigene Ideen und die aktive Mitgestaltung unserer Pflegeprozesse

## Deine beruflichen Perspektiven

Wir unterstützen dich dabei, deine fachlichen Interessen weiterzuentwickeln und zusätzliche Verantwortung zu übernehmen. Je nach Qualifikation und betrieblichem Bedarf bieten sich Entwicklungsmöglichkeiten in den Bereichen Wundmanagement, Hygiene, Qualitätsmanagement, Praxisanleitung, Medizinproduktesicherheit und Pflegeorganisation.

## Werde Teil unseres Teams!

Bringe deine Fachkompetenz, deine Persönlichkeit und deine Ideen ein. Gemeinsam gestalten wir eine ambulante Pflege, die Menschen in den Mittelpunkt stellt: unsere Patienten ebenso wie unsere Mitarbeitenden.

Wir freuen uns auf deine Bewerbung!`,
    },
    en: {
      title: "Registered Nurse (m/f/d), Home Care",
      excerpt: "Your expertise. Your passion. Your future with us.",
      body: `- ==Location:== Frankfurt am Main

Would you like to bring your nursing expertise to a modern, appreciative working environment and help people lead a self-determined life in their own home?

At Pflegedienst Stern we combine professional care with humanity, responsibility, and personal attention. We are looking for dedicated registered nurses who want to secure and develop the quality of home care together with us.

## Your profile

- Completed, state-recognised training as a Pflegefachfrau/-mann (registered nurse), geriatric nurse, or health and nursing professional, or an equivalent recognised qualification
- Professional experience in home or inpatient care is desirable
- Strong nursing and social skills
- An independent, structured, and responsible way of working
- Empathy and respect in dealing with patients and relatives
- Team spirit and intercultural competence
- Willingness to keep developing professionally and personally
- Sufficient German for safe communication and care documentation

## Your tasks

- Providing individual, needs-based, and activating care on your own responsibility
- Carrying out physician-prescribed medical treatment care under SGB V
- Carrying out physical care under SGB XI
- Assessing and determining individual care needs
- Planning, organising, shaping, and steering the care process
- Evaluating, analysing, securing, and developing the quality of care
- Assessing patients’ state of health and recognising changes relevant to their care at an early stage
- Carrying out and monitoring preventive care measures
- Giving medication, wound care, and other medical and nursing tasks in line with your qualification
- Keeping care documentation correct and up to date
- Advising and instructing patients and family caregivers
- Carrying out advisory visits under § 37 (3) SGB XI where you are suitably qualified and assigned
- Instructing and supporting nursing assistants and care assistants
- Delegating tasks responsibly and monitoring delegated care
- Working with doctors, therapists, pharmacies, and other partners across disciplines
- Helping with discharge and care management
- Applying and developing our quality, hygiene, and safety standards

## What we offer you

- A future-oriented job with responsible and varied tasks
- Structured and personal induction
- A family-like, multicultural, and appreciative working environment
- Regular in-house training and practical further education
- German courses for your language and professional development
- Insights into different specialist areas of care
- Individual opportunities for professional development
- Opportunities to take on additional specialist areas and responsibilities
- Fitness courses through our cooperation partners
- Regular employee goodies and small gestures of appreciation
- Summer parties, winter celebrations, and team events
- Room for your own ideas and an active role in shaping our care processes

## Your career prospects

We support you in developing your professional interests and taking on more responsibility. Depending on your qualification and our needs, you can develop in areas such as wound management, hygiene, quality management, practical instruction, medical device safety, and care organisation.

## Become part of our team!

Bring your expertise, your personality, and your ideas. Together we shape home care that puts people first: our patients as well as our employees.

We look forward to your application!`,
    },
  },
  {
    slug: "pflegefachassistenz",
    image: "/images/news/post-3.png",
    date,
    contact,
    de: {
      title: "Pflegefachassistenz (m/w/d), Ambulante Pflege",
      excerpt: "Mit Kompetenz unterstützen. Mit Herz begleiten. Gemeinsam wachsen.",
      body: `- ==Standort:== Frankfurt am Main

Du möchtest deine pflegerischen Kenntnisse sinnvoll einsetzen, Menschen in ihrem Alltag unterstützen und dich beruflich weiterentwickeln?

Beim Pflegedienst Stern erwartet dich eine abwechslungsreiche Tätigkeit in der ambulanten Pflege, bei der deine Fähigkeiten, dein Engagement und deine Persönlichkeit geschätzt werden.

Zur Verstärkung unseres Teams suchen wir motivierte Pflegefachassistenzkräfte, die gemeinsam mit unseren Pflegefachkräften eine professionelle und menschliche Versorgung unserer Patienten sicherstellen.

## Dein Profil

- Abgeschlossene und anerkannte Ausbildung in der Pflegefachassistenz, Altenpflegehilfe, Krankenpflegehilfe oder eine vergleichbare anerkannte Qualifikation
- Berufserfahrung in der ambulanten oder stationären Pflege ist von Vorteil
- Freude an der individuellen Versorgung und Betreuung pflegebedürftiger Menschen
- Einfühlungsvermögen, Geduld und Verantwortungsbewusstsein
- Zuverlässige und sorgfältige Arbeitsweise
- Fähigkeit zur Zusammenarbeit mit Pflegefachkräften und weiteren Berufsgruppen
- Bereitschaft zur fachlichen und persönlichen Weiterentwicklung
- Ausreichende Deutschkenntnisse für den jeweiligen Tätigkeitsbereich

## Deine Aufgaben

- Durchführung körperbezogener Pflegemaßnahmen entsprechend deiner beruflichen Qualifikation
- Unterstützung bei der Körperpflege, beim An- und Auskleiden sowie bei der Ausscheidung
- Unterstützung bei der Nahrungs- und Flüssigkeitsaufnahme
- Mobilisation und Förderung der körperlichen Selbstständigkeit unserer Patienten
- Mitwirkung bei pflegerischen Prophylaxen nach individueller Pflegeplanung
- Durchführung übertragener medizinischer Behandlungspflegemaßnahmen im Rahmen deiner Qualifikation und der geltenden vertraglichen Voraussetzungen
- Beobachtung des körperlichen und psychischen Zustandes unserer Patienten
- Frühzeitiges Erkennen und Weiterleiten pflegerelevanter Veränderungen an die zuständige Pflegefachkraft
- Mitwirkung bei der Umsetzung individueller Pflegeplanungen
- Unterstützung bei der Betreuung und Alltagsgestaltung
- Fachgerechte Dokumentation der erbrachten Leistungen und relevanten Beobachtungen
- Unterstützung bei der hauswirtschaftlichen Versorgung entsprechend dem individuellen Pflegebedarf
- Einhaltung der Hygiene-, Qualitäts- und Sicherheitsstandards
- Enge Zusammenarbeit mit Pflegefachkräften und weiteren Mitgliedern des Versorgungsteams
- Teilnahme an Teambesprechungen und internen Schulungen

## Was wir dir bieten

- Einen abwechslungsreichen und zukunftsorientierten Arbeitsplatz
- Eine strukturierte Einarbeitung entsprechend deiner bisherigen Berufserfahrung
- Fachliche Begleitung und Unterstützung durch erfahrene Pflegefachkräfte
- Ein familiäres und wertschätzendes Arbeitsumfeld
- Regelmäßige interne Schulungen und praxisorientierte Fortbildungen
- Deutschkurse zur Förderung deiner sprachlichen Kompetenzen
- Einblicke in unterschiedliche Fach- und Versorgungsbereiche der Pflege
- Möglichkeiten zur fachlichen und persönlichen Weiterentwicklung
- Fitnesskurse über unsere Kooperationspartner
- Regelmäßige Mitarbeiter-Goodies und persönliche Aufmerksamkeiten
- Gemeinsame Sommerfeste, Winterfeiern und Teamevents
- Raum für deine Ideen, Interessen und individuellen Stärken

## Deine Zukunft in der Pflege

Wir möchten dich nicht nur in deinem heutigen Aufgabenbereich unterstützen, sondern dir auch langfristige berufliche Perspektiven eröffnen. Gemeinsam schauen wir, wie du deine Kompetenzen erweitern und gegebenenfalls den nächsten Schritt in Richtung einer Ausbildung zur Pflegefachkraft gehen kannst.

## Werde Teil unseres Teams!

Deine Arbeit macht einen Unterschied. Mit deinem Engagement unterstützt du Menschen dabei, ihren Alltag selbstbestimmt und in ihrer vertrauten Umgebung zu gestalten.

Wir freuen uns darauf, dich kennenzulernen!`,
    },
    en: {
      title: "Nursing Assistant (m/f/d), Home Care",
      excerpt: "Support with skill. Care with heart. Grow together.",
      body: `- ==Location:== Frankfurt am Main

Would you like to put your nursing knowledge to good use, support people in their everyday lives, and develop professionally?

At Pflegedienst Stern you can expect varied work in home care, where your skills, your commitment, and your personality are valued.

To strengthen our team, we are looking for motivated nursing assistants who work with our registered nurses to provide professional and humane care for our patients.

## Your profile

- Completed and recognised training in nursing assistance, geriatric care assistance, or healthcare assistance, or a comparable recognised qualification
- Professional experience in home or inpatient care is an advantage
- Enjoyment in caring for and supporting people individually
- Empathy, patience, and a sense of responsibility
- A reliable and careful way of working
- Ability to work with registered nurses and other professional groups
- Willingness to develop professionally and personally
- Sufficient German for your area of work

## Your tasks

- Carrying out physical care in line with your professional qualification
- Helping with personal hygiene, dressing and undressing, and using the toilet
- Helping with eating and drinking
- Mobilising our patients and encouraging their physical independence
- Helping with preventive care measures according to the individual care plan
- Carrying out delegated medical treatment care within the scope of your qualification and the applicable contractual requirements
- Observing the physical and mental condition of our patients
- Recognising changes relevant to care early and passing them on to the responsible registered nurse
- Helping to put individual care plans into practice
- Supporting patients with activities and everyday life
- Documenting the care provided and relevant observations correctly
- Helping with household tasks according to individual care needs
- Keeping to hygiene, quality, and safety standards
- Working closely with registered nurses and other members of the care team
- Taking part in team meetings and in-house training

## What we offer you

- A varied and future-oriented job
- Structured induction that matches your previous experience
- Professional guidance and support from experienced registered nurses
- A family-like and appreciative working environment
- Regular in-house training and practical further education
- German courses to improve your language skills
- Insights into different specialist areas of care
- Opportunities for professional and personal development
- Fitness courses through our cooperation partners
- Regular employee goodies and personal gestures of appreciation
- Summer parties, winter celebrations, and team events
- Room for your ideas, interests, and individual strengths

## Your future in care

We want to support you not only in your work today, but also open up long-term career prospects for you. Together we look at how you can extend your skills and, if it suits you, take the next step towards training as a registered nurse.

## Become part of our team!

Your work makes a difference. With your commitment you help people shape their everyday lives independently and in their familiar surroundings.

We look forward to getting to know you!`,
    },
  },
  {
    slug: "pflegehilfskraft",
    image: "/images/mission/dignified-life.png",
    date,
    contact,
    de: {
      title: "Pflegehilfskraft (m/w/d), Ambulante Pflege",
      excerpt: "Menschlichkeit zählt. Engagement verbindet. Deine Zukunft beginnt bei uns.",
      body: `- ==Standort:== Frankfurt am Main

Du arbeitest gerne mit Menschen, möchtest einer sinnvollen Tätigkeit nachgehen und suchst einen Einstieg oder eine neue Perspektive in der Pflege?

Beim Pflegedienst Stern zählen deine Persönlichkeit, deine Motivation und deine Bereitschaft, Verantwortung im Rahmen deiner Fähigkeiten zu übernehmen.

Ob mit ersten Erfahrungen in der Pflege, als Wiedereinsteiger oder als motivierter Quereinsteiger: Wir begleiten dich bei deinem Einstieg in die ambulante Versorgung.

## Dein Profil

- Interesse an der Arbeit mit pflege- und unterstützungsbedürftigen Menschen
- Erste Erfahrungen in der Pflege oder Betreuung sind von Vorteil, aber nicht grundsätzlich erforderlich
- Einfühlungsvermögen, Geduld und Hilfsbereitschaft
- Zuverlässigkeit und Verantwortungsbewusstsein
- Respektvoller Umgang mit Menschen unterschiedlicher Herkunft und Lebenssituationen
- Teamfähigkeit und Lernbereitschaft
- Bereitschaft zur Teilnahme an internen Schulungen
- Ausreichende Deutschkenntnisse für den jeweiligen Aufgabenbereich

## Deine Aufgaben

- Unterstützung bei der täglichen Körperpflege entsprechend deiner Einarbeitung und Aufgabenübertragung
- Hilfe beim An- und Auskleiden
- Unterstützung bei der Nahrungs- und Flüssigkeitsaufnahme
- Unterstützung bei der Mobilität und alltäglichen Bewegungsabläufen
- Förderung der vorhandenen Fähigkeiten und Selbstständigkeit unserer Patienten
- Unterstützung bei der Tagesgestaltung und sozialen Teilhabe
- Persönliche Begleitung und individuelle Zuwendung
- Unterstützung bei Einkäufen und alltäglichen Besorgungen
- Hilfe bei der Haushaltsführung, Wäschepflege und Mahlzeitenzubereitung
- Beobachtung und Weitergabe von Veränderungen oder Auffälligkeiten an die zuständige Pflegefachkraft
- Dokumentation der erbrachten Leistungen entsprechend den betrieblichen Vorgaben
- Umsetzung der übertragenen Aufgaben gemäß individueller Pflegeplanung
- Einhaltung unserer Hygiene- und Sicherheitsstandards
- Zusammenarbeit mit Pflegefachkräften und Pflegefachassistenzkräften

## Was wir dir bieten

- Einen sinnstiftenden Einstieg in die ambulante Pflege
- Eine persönliche und strukturierte Einarbeitung
- Fachliche Anleitung und Unterstützung durch erfahrene Mitarbeitende
- Regelmäßige interne Schulungen zur Erweiterung deiner pflegerischen Kenntnisse
- Deutschkurse zur sprachlichen und beruflichen Förderung
- Einblicke in verschiedene Tätigkeits- und Versorgungsbereiche der Pflege
- Möglichkeiten zur persönlichen und beruflichen Weiterentwicklung
- Ein familiäres, multikulturelles und wertschätzendes Team
- Fitnesskurse über unsere Kooperationspartner
- Regelmäßige Mitarbeiter-Goodies und kleine Aufmerksamkeiten
- Gemeinsame Sommerfeste, Winterfeiern und Teamevents
- Anerkennung deiner Arbeit und deines persönlichen Engagements

## Dein Einstieg mit Perspektive

Du möchtest langfristig in der Pflege arbeiten und dich beruflich qualifizieren? Wir unterstützen dich dabei, deine Fähigkeiten zu entdecken, praktische Erfahrungen zu sammeln und mögliche Wege zu einer anerkannten pflegerischen Ausbildung kennenzulernen.

## Werde Teil unseres Teams!

Für uns zählt nicht nur dein bisheriger beruflicher Weg, sondern auch deine Motivation, Menschen zu unterstützen und gemeinsam mit uns zu wachsen.

Starte deine Zukunft in der Pflege. Wir freuen uns auf deine Bewerbung!`,
    },
    en: {
      title: "Care Assistant (m/f/d), Home Care",
      excerpt: "Humanity counts. Commitment connects. Your future starts with us.",
      body: `- ==Location:== Frankfurt am Main

Do you enjoy working with people, want to do something meaningful, and are looking for a way into care or a new perspective in it?

At Pflegedienst Stern, what counts is your personality, your motivation, and your willingness to take on responsibility within your abilities.

Whether you have some first experience in care, are returning to work, or are motivated to change careers: we support you as you start out in home care.

## Your profile

- Interest in working with people who need care and support
- First experience in care or support is an advantage, but not essential
- Empathy, patience, and willingness to help
- Reliability and a sense of responsibility
- Respect for people of different origins and in different life situations
- Team spirit and willingness to learn
- Willingness to take part in in-house training
- Sufficient German for your area of work

## Your tasks

- Helping with daily personal hygiene in line with your induction and assigned tasks
- Helping with dressing and undressing
- Helping with eating and drinking
- Helping with mobility and everyday movements
- Encouraging our patients’ abilities and independence
- Helping to structure the day and take part in social life
- Personal company and individual attention
- Helping with shopping and everyday errands
- Helping with the household, laundry, and preparing meals
- Observing changes or anything unusual and passing it on to the responsible registered nurse
- Documenting the care provided according to our guidelines
- Carrying out assigned tasks according to the individual care plan
- Keeping to our hygiene and safety standards
- Working with registered nurses and nursing assistants

## What we offer you

- A meaningful start in home care
- Personal and structured induction
- Professional instruction and support from experienced colleagues
- Regular in-house training to extend your care knowledge
- German courses to support your language and career
- Insights into different areas of care work
- Opportunities for personal and professional development
- A family-like, multicultural, and appreciative team
- Fitness courses through our cooperation partners
- Regular employee goodies and small gestures of appreciation
- Summer parties, winter celebrations, and team events
- Recognition of your work and your personal commitment

## A start with prospects

Would you like to work in care in the long term and gain a qualification? We help you discover your abilities, gather practical experience, and find out about possible routes to a recognised care qualification.

## Become part of our team!

What counts for us is not only your career so far, but also your motivation to support people and to grow together with us.

Start your future in care. We look forward to your application!`,
    },
  },
];

export const seedInternships = [
  {
    slug: "ausbildung-pflegefachfrau-pflegefachmann",
    image: "/images/home/hero.png",
    date,
    contact,
    de: {
      title: "Ausbildung zur Pflegefachfrau / zum Pflegefachmann (m/w/d)",
      excerpt: "Dein Talent. Deine Leidenschaft. Deine Zukunft in der Pflege.",
      body: `- ==Ausbildungsstandort:== Frankfurt am Main
- ==Ausbildungsdauer:== 3 Jahre
- ==Abschluss:== Staatlich anerkannte Pflegefachfrau / staatlich anerkannter Pflegefachmann

Du möchtest einen Beruf erlernen, der Sinn stiftet, Menschen verbindet und dir vielfältige Zukunftsperspektiven eröffnet? Du interessierst dich für Medizin, Gesundheit, soziale Zusammenhänge und die Arbeit mit Menschen?

Dann starte deine berufliche Zukunft beim Pflegedienst Stern!

Mit der generalistischen Pflegeausbildung erwirbst du umfassende medizinische, pflegerische und soziale Kompetenzen, die dir nach deinem Abschluss zahlreiche berufliche Möglichkeiten im Gesundheitswesen eröffnen. Wir begleiten dich auf deinem Weg zu einer qualifizierten Pflegefachkraft und unterstützen dich dabei, deine persönlichen und fachlichen Stärken zu entdecken und weiterzuentwickeln.

## Deine Ausbildung auf einen Blick

- Ausbildungsdauer: 3 Jahre in Vollzeit
- Mindestens 2.100 Stunden theoretischer und praktischer Unterricht
- Mindestens 2.500 Stunden praktische Ausbildung
- Wechsel zwischen Pflegeschule und praktischen Ausbildungsphasen
- Qualifizierte Praxisanleitung und persönliche Ausbildungsbegleitung
- Ausbildungsvergütung während der gesamten Ausbildungszeit
- Staatliche Abschlussprüfung mit schriftlichem, mündlichem und praktischem Prüfungsteil
- Bundesweit anerkannter Berufsabschluss

## Diese Pflegebereiche lernst du kennen

Während deiner generalistischen Ausbildung durchläufst du verschiedene Einrichtungen und Fachbereiche des Gesundheitswesens. Die praktischen Einsätze erfolgen bei uns und bei entsprechenden Ausbildungskooperationspartnern.

- ==Ambulante Akut- und Langzeitpflege:== Individuelle Versorgung von Menschen in ihrem eigenen Zuhause, medizinische Behandlungspflege und Förderung der Selbstständigkeit.
- ==Stationäre Akutpflege:== Versorgung von Patienten im Krankenhaus, beispielsweise in internistischen und chirurgischen Fachbereichen.
- ==Stationäre Langzeitpflege:== Betreuung und Versorgung älterer und langfristig pflegebedürftiger Menschen in Pflegeeinrichtungen.
- ==Pädiatrische Versorgung:== Pflege und Betreuung von Kindern und Jugendlichen unter Berücksichtigung ihrer altersbedingten Bedürfnisse.
- ==Psychiatrische Versorgung:== Begleitung und Unterstützung von Menschen mit psychischen Erkrankungen und besonderen psychosozialen Bedürfnissen.
- ==Weitere pflegerische Einsatzbereiche:== Je nach Ausbildungsplanung beispielsweise Palliativversorgung, Rehabilitation, Pflegeberatung oder weitere spezialisierte Versorgungsbereiche.
- ==Vertiefungseinsatz:== Erweiterung und Festigung deiner pflegerischen Kompetenzen im vorgesehenen Vertiefungsbereich.

## Das lernst du bei uns

- Professionelle, individuelle und aktivierende Pflege von Menschen aller Altersgruppen
- Erhebung und Einschätzung des individuellen Pflegebedarfs
- Planung, Organisation, Durchführung und Evaluation von Pflegeprozessen
- Durchführung medizinischer Behandlungspflege unter fachlicher Anleitung
- Medikamentenmanagement und Arzneimittelsicherheit
- Wundversorgung und Grundlagen des Wundmanagements
- Durchführung von Injektionen sowie Blutdruck- und Blutzuckermessungen
- Grundlagen der Anatomie, Physiologie, Krankheitslehre und Pharmakologie
- Gesundheitsförderung, Prävention und pflegerische Prophylaxen
- Umgang mit akuten Pflegesituationen und medizinischen Notfällen
- Pflege und Betreuung von Menschen mit Demenz
- Kommunikation mit Patienten, Angehörigen und weiteren Berufsgruppen
- Beratung und Anleitung pflegender Angehöriger
- Grundlagen des Pflege- und Sozialrechts
- Organisation und Finanzierung ambulanter Pflegeleistungen
- Professionelle Pflegedokumentation
- Hygiene, Infektionsprävention und Patientensicherheit
- Grundlagen des Qualitäts- und Risikomanagements
- Interdisziplinäre Zusammenarbeit mit Ärzten, Therapeuten und weiteren Kooperationspartnern
- Ethische Grundlagen und verantwortungsbewusstes Handeln im Pflegeberuf

Mit zunehmendem Ausbildungsstand übernimmst du schrittweise mehr Verantwortung und entwickelst die notwendigen Kompetenzen für deine spätere Tätigkeit als Pflegefachkraft.

## Das bringst du mit

- Mittlerer Schulabschluss oder ein gleichwertiger anerkannter Bildungsabschluss
- Alternativ ein Hauptschulabschluss in Verbindung mit einer gesetzlich anerkannten beruflichen Vorqualifikation
- Gesundheitliche Eignung für den Pflegeberuf
- Persönliche Zuverlässigkeit
- Ausreichende Deutschkenntnisse
- Interesse an medizinischen, pflegerischen und sozialen Themen
- Einfühlungsvermögen und Freude an der Arbeit mit Menschen
- Verantwortungsbewusstsein, Teamfähigkeit und Lernbereitschaft
- Motivation zur persönlichen und beruflichen Weiterentwicklung

## Was wir dir während deiner Ausbildung bieten

- Eine abwechslungsreiche und praxisorientierte Ausbildung
- Persönliche Begleitung durch qualifizierte Praxisanleitende
- Strukturierte Einarbeitung und regelmäßige Feedbackgespräche
- Unterstützung bei der Entwicklung deiner fachlichen Kompetenzen
- Regelmäßige interne Schulungen und praxisorientierte Fortbildungen
- Deutschkurse zur Förderung deiner sprachlichen und beruflichen Fähigkeiten
- Einblicke in unterschiedliche Fach- und Versorgungsbereiche der Pflege
- Fitnesskurse über unsere Kooperationspartner
- Regelmäßige Azubi- und Mitarbeiter-Goodies
- Gemeinsame Sommerfeste und Winterfeiern
- Ein familiäres, multikulturelles und wertschätzendes Arbeitsumfeld
- Individuelle Entwicklungsmöglichkeiten und berufliche Perspektiven nach erfolgreichem Ausbildungsabschluss

## Deine Karriereperspektiven nach der Ausbildung

Mit deinem Abschluss als Pflegefachfrau oder Pflegefachmann stehen dir zahlreiche berufliche Entwicklungsmöglichkeiten offen. Je nach Berufserfahrung und weiteren Qualifikationen kannst du dich beispielsweise in folgenden Bereichen spezialisieren:

- Wundmanagement
- Praxisanleitung
- Pflegeberatung
- Qualitätsmanagement
- Hygienemanagement
- Palliativpflege
- Intensiv- und Anästhesiepflege
- Gerontopsychiatrische Pflege
- Pflegedienstleitung und Pflegeorganisation
- Weiterführende Studiengänge im Pflege- und Gesundheitswesen

## Starte deine Zukunft beim Pflegedienst Stern!

Wir möchten dich nicht nur ausbilden, sondern dich auf deinem persönlichen und beruflichen Weg begleiten. Entdecke deine Stärken, entwickle deine Fähigkeiten und werde Teil eines Teams, das gemeinsam Verantwortung übernimmt und die Pflege von morgen gestaltet.

Deine Zukunft beginnt mit dem ersten Schritt. Wir freuen uns auf deine Bewerbung!`,
    },
    en: {
      title: "Training as a Registered Nurse (m/f/d)",
      excerpt: "Your talent. Your passion. Your future in care.",
      body: `- ==Training location:== Frankfurt am Main
- ==Length of training:== 3 years
- ==Qualification:== State-recognised registered nurse (Pflegefachfrau / Pflegefachmann)

Would you like to learn a profession that has meaning, connects people, and opens up many prospects for the future? Are you interested in medicine, health, social issues, and working with people?

Then start your professional future at Pflegedienst Stern!

In the generalist nursing training you gain broad medical, nursing, and social skills that open up many career options in healthcare once you qualify. We support you on your way to becoming a qualified registered nurse and help you discover and develop your personal and professional strengths.

## Your training at a glance

- Length of training: 3 years full-time
- At least 2,100 hours of theoretical and practical lessons
- At least 2,500 hours of practical training
- Alternating between nursing school and practical placements
- Qualified practical instruction and personal support throughout your training
- Training pay for the entire length of your training
- State final examination with written, oral, and practical parts
- A professional qualification recognised throughout Germany

## The areas of care you get to know

During your generalist training you work in different facilities and specialist areas of healthcare. The practical placements take place with us and with our training partners.

- ==Acute and long-term home care:== individual care for people in their own homes, medical treatment care, and support for their independence.
- ==Acute inpatient care:== caring for patients in hospital, for example in internal medicine and surgery.
- ==Long-term inpatient care:== supporting and caring for older people and people with long-term care needs in care facilities.
- ==Paediatric care:== nursing and supporting children and young people with regard to the needs of their age.
- ==Psychiatric care:== accompanying and supporting people with mental illnesses and special psychosocial needs.
- ==Other areas of care:== depending on your training plan, for example palliative care, rehabilitation, care counselling, or other specialist areas.
- ==In-depth placement:== extending and consolidating your nursing skills in your chosen area.

## What you learn with us

- Professional, individual, and activating care for people of all ages
- Determining and assessing individual care needs
- Planning, organising, carrying out, and evaluating care processes
- Carrying out medical treatment care under professional guidance
- Medication management and drug safety
- Wound care and the basics of wound management
- Giving injections and measuring blood pressure and blood sugar
- Basics of anatomy, physiology, pathology, and pharmacology
- Health promotion, prevention, and preventive care measures
- Dealing with acute care situations and medical emergencies
- Caring for and supporting people with dementia
- Communicating with patients, relatives, and other professional groups
- Advising and instructing family caregivers
- Basics of care and social law
- Organising and financing home care services
- Professional care documentation
- Hygiene, infection prevention, and patient safety
- Basics of quality and risk management
- Working with doctors, therapists, and other partners across disciplines
- Ethical principles and responsible conduct in the nursing profession

As your training progresses, you gradually take on more responsibility and develop the skills you need for your later work as a registered nurse.

## What you bring

- An intermediate school-leaving certificate (Mittlerer Schulabschluss) or an equivalent recognised qualification
- Alternatively, a lower secondary school-leaving certificate (Hauptschulabschluss) together with a previous vocational qualification recognised by law
- Suitable health for the nursing profession
- Personal reliability
- Sufficient German
- Interest in medical, nursing, and social topics
- Empathy and enjoyment in working with people
- A sense of responsibility, team spirit, and willingness to learn
- Motivation to develop personally and professionally

## What we offer you during your training

- Varied, practice-oriented training
- Personal support from qualified practical instructors
- Structured induction and regular feedback sessions
- Support in developing your professional skills
- Regular in-house training and practical further education
- German courses to support your language and professional skills
- Insights into different specialist areas of care
- Fitness courses through our cooperation partners
- Regular trainee and employee goodies
- Summer parties and winter celebrations
- A family-like, multicultural, and appreciative working environment
- Individual development opportunities and career prospects once you have qualified

## Your career prospects after training

As a qualified registered nurse you have many options for professional development. Depending on your experience and further qualifications, you can specialise in areas such as:

- Wound management
- Practical instruction
- Care counselling
- Quality management
- Hygiene management
- Palliative care
- Intensive care and anaesthesia nursing
- Geriatric psychiatric care
- Nursing management and care organisation
- Further degree programmes in nursing and healthcare

## Start your future at Pflegedienst Stern!

We don’t just want to train you, we want to accompany you on your personal and professional path. Discover your strengths, develop your abilities, and become part of a team that takes responsibility together and shapes the care of tomorrow.

Your future begins with the first step. We look forward to your application!`,
    },
  },
  {
    slug: "ausbildung-pflegefachassistenz",
    image: "/images/services/hero.png",
    date,
    contact,
    de: {
      title: "Ausbildung zur Pflegefachassistentin / zum Pflegefachassistenten (m/w/d)",
      excerpt: "Mit Herz beginnen. Mit Wissen wachsen. Mit Perspektive durchstarten.",
      body: `- ==Ausbildungsstandort:== Frankfurt am Main
- ==Ausbildungsdauer:== 18 Monate
- ==Abschluss:== Staatlich anerkannte Pflegefachassistentin / staatlich anerkannter Pflegefachassistent

Du möchtest Menschen unterstützen, Verantwortung übernehmen und einen abwechslungsreichen Beruf mit langfristigen Perspektiven erlernen?

Die Ausbildung in der Pflegefachassistenz bietet dir einen qualifizierten Einstieg in das Gesundheitswesen und eröffnet dir vielfältige Möglichkeiten zur persönlichen und beruflichen Weiterentwicklung.

Beim Pflegedienst Stern lernst du, Menschen aller Altersgruppen professionell zu begleiten, ihre Selbstständigkeit zu fördern und Pflegefachkräfte bei der individuellen Versorgung von Patienten zu unterstützen.

Wir begleiten dich Schritt für Schritt auf deinem Weg zu einem staatlich anerkannten Berufsabschluss.

## Deine Ausbildung auf einen Blick

- Ausbildungsdauer: 18 Monate in Vollzeit
- Mindestens 1.050 Stunden theoretischer und praktischer Unterricht
- Mindestens 1.280 Stunden praktische Ausbildung
- Generalistische und bundesweit einheitliche Pflegeausbildung
- Wechsel zwischen schulischer und praktischer Ausbildung
- Persönliche Begleitung durch qualifizierte Praxisanleitende
- Ausbildungsvergütung während der gesamten Ausbildungszeit
- Staatliche Abschlussprüfung mit schriftlichem, mündlichem und praktischem Prüfungsteil
- Bundesweit anerkannter Berufsabschluss

## Diese Pflegebereiche lernst du kennen

Während deiner Ausbildung erhältst du umfassende Einblicke in die zentralen Versorgungsbereiche der Pflege. Deine praktischen Ausbildungsabschnitte finden bei uns sowie bei entsprechenden Ausbildungskooperationspartnern statt.

- ==Ambulante Akut- und Langzeitpflege:== Unterstützung und Versorgung pflegebedürftiger Menschen in ihrer vertrauten häuslichen Umgebung.
- ==Stationäre Akutpflege:== Mitwirkung bei der Versorgung von Patienten während eines Krankenhausaufenthaltes.
- ==Stationäre Langzeitpflege:== Pflege, Betreuung und Alltagsbegleitung älterer und dauerhaft pflegebedürftiger Menschen.
- ==Weitere pflegerische Einsatzbereiche:== Abhängig von der Ausbildungsplanung erhältst du zusätzliche Einblicke in allgemeine oder spezialisierte Bereiche der Pflege.

## Das lernst du bei uns

- Professionelle Unterstützung von Menschen aller Altersgruppen bei der Bewältigung ihres Alltags
- Durchführung körperbezogener Pflegemaßnahmen
- Unterstützung bei der Körperpflege, Ernährung, Ausscheidung und Mobilität
- Förderung der Selbstständigkeit und vorhandener Fähigkeiten
- Durchführung geplanter Pflegemaßnahmen in nicht komplexen Pflegesituationen
- Mitwirkung bei der Versorgung von Menschen in komplexen Pflegesituationen
- Unterstützung von Pflegefachkräften bei der Umsetzung des Pflegeprozesses
- Grundlagen der Anatomie, Physiologie und Krankheitslehre
- Beobachtung des körperlichen und psychischen Gesundheitszustandes
- Erkennen und Weiterleiten pflegerelevanter Veränderungen
- Durchführung übertragener medizinischer Maßnahmen entsprechend deiner erworbenen Kompetenzen
- Grundlagen der Blutdruck-, Puls- und Blutzuckermessung
- Mitwirkung bei pflegerischen Prophylaxen und gesundheitsfördernden Maßnahmen
- Umgang mit Menschen mit Demenz und anderen kognitiven Einschränkungen
- Soziale Betreuung und Förderung der gesellschaftlichen Teilhabe
- Kommunikation mit Patienten, Angehörigen und Pflegefachkräften
- Begleitung von Menschen in palliativen Pflegesituationen und in der letzten Lebensphase
- Grundlagen der Ersten Hilfe und richtiges Verhalten in Notfallsituationen
- Hygiene, Infektionsprävention und Arbeitssicherheit
- Fachgerechte Dokumentation der erbrachten Pflegemaßnahmen
- Zusammenarbeit im interdisziplinären Versorgungsteam

Während deiner Ausbildung entwickelst du schrittweise die Kompetenzen, um geeignete pflegerische Maßnahmen selbstständig durchzuführen und Pflegefachkräfte bei anspruchsvollen Versorgungssituationen zu unterstützen.

## Das bringst du mit

- Hauptschulabschluss, einen gleichwertigen Schulabschluss oder eine abgeschlossene Berufsausbildung
- Unter bestimmten gesetzlichen Voraussetzungen ist auch ein Zugang ohne Schulabschluss möglich
- Gesundheitliche Eignung für den Pflegeberuf
- Persönliche Zuverlässigkeit
- Ausreichende Deutschkenntnisse
- Freude an der Arbeit mit Menschen
- Einfühlungsvermögen, Geduld und Hilfsbereitschaft
- Verantwortungsbewusstsein und Teamfähigkeit
- Interesse an medizinischen und pflegerischen Themen
- Motivation, Neues zu lernen und dich beruflich weiterzuentwickeln

## Was wir dir während deiner Ausbildung bieten

- Einen qualifizierten und praxisorientierten Einstieg in die Pflege
- Persönliche Begleitung durch erfahrene Pflegefachkräfte und Praxisanleitende
- Eine strukturierte Einarbeitung und regelmäßige Feedbackgespräche
- Unterstützung bei der Entwicklung deiner praktischen Fähigkeiten
- Regelmäßige interne Schulungen und praxisorientierte Fortbildungen
- Deutschkurse zur sprachlichen und beruflichen Förderung
- Einblicke in unterschiedliche Fach- und Versorgungsbereiche der Pflege
- Fitnesskurse über unsere Kooperationspartner
- Regelmäßige Azubi- und Mitarbeiter-Goodies
- Gemeinsame Sommerfeste und Winterfeiern
- Ein familiäres, multikulturelles und wertschätzendes Arbeitsumfeld
- Berufliche Entwicklungsmöglichkeiten nach erfolgreichem Ausbildungsabschluss

## Dein Abschluss ist erst der Anfang

Mit deiner abgeschlossenen Ausbildung zur Pflegefachassistenz stehen dir zahlreiche Tätigkeitsfelder offen, beispielsweise in ambulanten Pflegediensten, Krankenhäusern, stationären Pflegeeinrichtungen und weiteren Einrichtungen des Gesundheitswesens.

Du möchtest anschließend noch mehr Verantwortung übernehmen und dich zur Pflegefachfrau oder zum Pflegefachmann weiterqualifizieren?

Unter den gesetzlichen Voraussetzungen kannst du die dreijährige Pflegefachkraftausbildung verkürzen und damit den nächsten Schritt auf deinem beruflichen Karriereweg gehen.

Wir unterstützen dich dabei, deine individuellen Möglichkeiten zu entdecken und deine beruflichen Ziele weiterzuverfolgen.

## Werde Teil unseres Teams!

Du brauchst nicht bereits alles zu können. Viel wichtiger sind deine Motivation, deine Persönlichkeit und deine Bereitschaft, gemeinsam mit uns zu lernen.

Starte deine Ausbildung beim Pflegedienst Stern und entscheide dich für einen Beruf, in dem deine Arbeit jeden Tag einen Unterschied macht.

Wir freuen uns auf dich und deine Bewerbung!`,
    },
    en: {
      title: "Training as a Nursing Assistant (m/f/d)",
      excerpt: "Start with heart. Grow with knowledge. Set off with prospects.",
      body: `- ==Training location:== Frankfurt am Main
- ==Length of training:== 18 months
- ==Qualification:== State-recognised nursing assistant (Pflegefachassistentin / Pflegefachassistent)

Would you like to support people, take on responsibility, and learn a varied profession with long-term prospects?

Training in nursing assistance gives you a qualified start in healthcare and opens up many opportunities for personal and professional development.

At Pflegedienst Stern you learn to support people of all ages professionally, to encourage their independence, and to assist registered nurses with the individual care of patients.

We accompany you step by step on your way to a state-recognised professional qualification.

## Your training at a glance

- Length of training: 18 months full-time
- At least 1,050 hours of theoretical and practical lessons
- At least 1,280 hours of practical training
- Generalist nursing training that is the same throughout Germany
- Alternating between school and practical training
- Personal support from qualified practical instructors
- Training pay for the entire length of your training
- State final examination with written, oral, and practical parts
- A professional qualification recognised throughout Germany

## The areas of care you get to know

During your training you gain broad insights into the main areas of care. The practical parts of your training take place with us and with our training partners.

- ==Acute and long-term home care:== supporting and caring for people in their familiar home surroundings.
- ==Acute inpatient care:== helping to care for patients during a hospital stay.
- ==Long-term inpatient care:== nursing, supporting, and accompanying older people and people with permanent care needs in everyday life.
- ==Other areas of care:== depending on your training plan, you gain additional insights into general or specialist areas of care.

## What you learn with us

- Supporting people of all ages professionally in managing their everyday lives
- Carrying out physical care
- Helping with personal hygiene, nutrition, using the toilet, and mobility
- Encouraging independence and existing abilities
- Carrying out planned care in non-complex care situations
- Helping to care for people in complex care situations
- Supporting registered nurses in putting the care process into practice
- Basics of anatomy, physiology, and pathology
- Observing physical and mental health
- Recognising changes relevant to care and passing them on
- Carrying out delegated medical tasks in line with the skills you have gained
- Basics of measuring blood pressure, pulse, and blood sugar
- Helping with preventive care and health-promoting measures
- Working with people with dementia and other cognitive impairments
- Social support and encouraging participation in society
- Communicating with patients, relatives, and registered nurses
- Accompanying people in palliative care situations and in the last phase of life
- Basics of first aid and the right response in emergencies
- Hygiene, infection prevention, and occupational safety
- Documenting the care provided correctly
- Working in an interdisciplinary care team

During your training you gradually develop the skills to carry out suitable care tasks independently and to support registered nurses in demanding care situations.

## What you bring

- A lower secondary school-leaving certificate (Hauptschulabschluss), an equivalent certificate, or completed vocational training
- Under certain legal conditions, you can also start without a school-leaving certificate
- Suitable health for the nursing profession
- Personal reliability
- Sufficient German
- Enjoyment in working with people
- Empathy, patience, and willingness to help
- A sense of responsibility and team spirit
- Interest in medical and nursing topics
- Motivation to learn new things and develop professionally

## What we offer you during your training

- A qualified, practice-oriented start in care
- Personal support from experienced registered nurses and practical instructors
- Structured induction and regular feedback sessions
- Support in developing your practical skills
- Regular in-house training and practical further education
- German courses to support your language and career
- Insights into different specialist areas of care
- Fitness courses through our cooperation partners
- Regular trainee and employee goodies
- Summer parties and winter celebrations
- A family-like, multicultural, and appreciative working environment
- Opportunities for professional development once you have qualified

## Your qualification is only the beginning

With your completed training in nursing assistance, many fields of work are open to you, for example in home care services, hospitals, inpatient care facilities, and other healthcare facilities.

Would you like to take on even more responsibility afterwards and qualify as a registered nurse?

Under the legal conditions, you can shorten the three-year nursing training and so take the next step in your career.

We help you discover your individual options and pursue your professional goals.

## Become part of our team!

You don’t have to be able to do everything already. Your motivation, your personality, and your willingness to learn together with us matter much more.

Start your training at Pflegedienst Stern and choose a profession in which your work makes a difference every day.

We look forward to you and your application!`,
    },
  },
];
