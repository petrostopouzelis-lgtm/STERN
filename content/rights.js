/**
 * Care rights posts (Figma "Discover your care rights as a care receiver / care
 * taker post"), German and English.
 *
 * Each topic: title, text, notes (the bold lines), more (the "Read More" box).
 * nav is the button label in the tablet / mobile "Navigate To" box, id its anchor
 * (\u00ad: soft hyphen, so long German words break with a hyphen in the small boxes).
 * Text fixes against Figma are listed in the README.
 */

export const rightsPages = {
  en: {
    navigate: "Navigate To",
    introduction: "Introduction",
    readMore: "Read More",
    by: "By",
    banner: {
      title: "Your Care Journey Starts with a Conversation",
      text: "Schedule a personal consultation and let us help you find the right support.",
      button: "Book Consultation",
    },
  },
  de: {
    navigate: "Navigieren zu",
    introduction: "Einleitung",
    readMore: "Mehr erfahren",
    by: "Von",
    banner: {
      title: "Ihr Weg in der Pflege beginnt mit einem Gespräch",
      text: "Vereinbaren Sie eine persönliche Beratung und lassen Sie sich von uns dabei helfen, die passende Unterstützung zu finden.",
      button: "Beratung buchen",
    },
  },
};

export const rightsPosts = {
  "careReceiverRights": {
    "image": "/images/care/myself-intro.jpg",
    "author": "John Doe",
    "date": "2025-09-22",
    "en": {
      "eyebrow": "Consultation",
      "title": "Discover your care rights as a care receiver",
      "lead": "Clear, practical guidance on the benefits you can use at home, in day or night care, or for short stays—plus what helps with equipment, home changes, and digital tools.",
      "intro": "Navigating care shouldn’t feel like a maze. In Germany, long-term care insurance provides different benefits depending on your care level (Pflegegrad 1–5) and living situation. You can receive cash (paid to you), in-kind services (provided by professionals), or a mix of both. Some budgets are monthly, others are annual. Below you’ll find plain-language summaries first; open each “Read more” for details and amounts (as of 2025).",
      "topics": [
        {
          "id": "relief",
          "nav": "Relief",
          "title": "Relief (monthly budget for everyday support)",
          "text": "Relief funding is a small monthly budget designed to make everyday life easier and give family caregivers a breather. It can cover recognized “support in daily life,” such as supervised activities, help with errands and housekeeping, or accompaniment to appointments. Because it’s purpose-bound, it doesn’t replace nursing care; it complements it—filling the small but important gaps that keep daily routines steady and stress lower. From 2025 this allowance is available across all care levels, and you can usually submit invoices for reimbursement or have approved providers bill your fund directly.",
          "notes": [
            "The relief budget is separate from cash or in-kind care. Unused amounts can usually be carried over for a time—ask your care fund how carryover works this year.",
            "You can often combine relief with day/night care or short-term options to round out support during busy periods."
          ],
          "more": "The relief budget (Entlastungsbetrag) is separate from cash or in-kind care and is purpose-bound to recognized services (e.g., support in everyday life, household assistance via approved providers, or parts of outpatient care per §36 SGB XI). Carryover rules, recognition criteria for providers, and what counts as “support in daily life” vary by state; your fund applies the federal framework and local lists. Receipts/invoices must specify the service type and provider approval; reimbursement is up to €131/month, with retroactive submission windows defined by your fund. Transport to day care may be included in day/night care, not the relief budget."
        },
        {
          "id": "care-allowance",
          "nav": "Care Allowance",
          "title": "Care Allowance (cash)",
          "text": "If you’re cared for at home by family, friends, or other non-professional helpers, you can opt for a monthly care allowance. It’s paid to you, and you decide how to pass it on to your caregiver. This route maximizes flexibility for families who organize care themselves, and it can be combined with professional services when needed.",
          "notes": [
            "Your care level is set via an assessment visit (statutory: MD; private: Medicproof). If you disagree with the result, you can appeal.",
            "If you later use professional services, you can mix cash and in-kind care; your cash is reduced proportionally to the in-kind services used (a “combination benefit”)."
          ],
          "more": "The care allowance (Pflegegeld) is available from care level 2 onward. 2025 monthly amounts: PG2 €347, PG3 €599, PG4 €800, PG5 €990. If you also use professional services, you can choose a combination benefit: your cash is reduced proportionally to the share of the monthly in-kind budget you use. To keep receiving cash, advisory visits under §37(3) SGB XI are mandatory: twice per year for PG2–3 and quarterly for PG4–5. These visits are performed by approved services, are free for you, and help ensure your care plan remains safe and appropriate."
        },
        {
          "id": "in-kind-care",
          "nav": "In-Kind Care",
          "title": "In-Kind Care (professional services at home)",
          "text": "In-kind care means a licensed outpatient nursing service visits you at home for personal care, mobility support, medication administration, wound care, and related tasks. The fund pays the provider directly up to a monthly cap. Many people mix in-kind support with informal care to build a week that’s realistic: professionals for clinical or time-critical tasks, family for the rest.",
          "notes": [
            "You can choose only in-kind, only cash, or a combination. The more in-kind care you use, the less cash you receive—and vice-versa. Your care fund handles the math and pays the provider directly."
          ],
          "more": "2025 monthly caps for in-kind care (Pflegesachleistungen): PG2 €796, PG3 €1,497, PG4 €1,859, PG5 €2,299. There is no in-kind cap for PG1. You may combine cash and in-kind; the fund calculates your remaining cash based on the percentage of the in-kind cap used that month. If you don’t fully need professional nursing time, the 40% conversion option allows shifting a portion of the unused in-kind cap into recognized everyday-support services (see Relief), which can be operationally easier than reimbursing many small invoices."
        },
        {
          "id": "short-term-care",
          "nav": "Short-Term Care",
          "title": "Short-Term Care (when home care isn’t possible—or your caregiver is away)",
          "text": "Short-term care fills temporary gaps: recovery phases, sudden changes in health, or a caregiver’s break. Depending on what’s needed, the support can be provided at home by a substitute carer or in a care facility. The emphasis is continuity—keeping you safe and supported while the regular routine is on pause.",
          "notes": [
            "From 1 July 2025, there is a combined annual budget of up to €3,539 for substitute and short-term care, for up to 8 weeks per year in total. Your fund helps you split the budget depending on your situation."
          ],
          "more": "Since 1 July 2025, substitute care (Verhinderungspflege) and short-term inpatient care (Kurzzeitpflege) share a combined annual budget of up to €3,539 for up to 8 weeks per calendar year. You and your advisor can allocate this pot flexibly between the two forms of support. Previously complicated transfer rules between budgets no longer apply. For near relatives who provide substitute care, the law allows higher reimbursable amounts pegged to the care allowance. If you used either service earlier in the year, those amounts are counted against the new annual pot. Eligibility generally requires care level 2 or higher."
        },
        {
          "id": "day-and-night-care",
          "nav": "Day & Night Care",
          "title": "Day & Night Care (structured support outside the home)",
          "text": "Short-term care fills temporary gaps: recovery phases, sudden changes in health, or a caregiver’s break. Depending on what’s needed, the support can be provided at home by a substitute carer or in a care facility. The emphasis is continuity—keeping you safe and supported while the regular routine is on pause.",
          "notes": [
            "Transport can often be arranged; ask facilities about pickup routes. Your relief budget may also cover parts of the day/night routine from approved providers."
          ],
          "more": "2025 monthly allowances for day/night (teilstationäre) care are: PG2 €721, PG3 €1,357, PG4 €1,685, PG5 €2,085. Transport can often be arranged via the facility. This benefit is separate from the in-kind home-care cap and can be used in addition to cash or combination benefits, subject to the fund’s coordination rules. Your relief allowance may cover portions of routine surrounding services where applicable."
        },
        {
          "id": "care-aids",
          "nav": "Care Aids",
          "title": "Care Aids (equipment & consumables)",
          "text": "Care aids make home care safer and smoother. Consumables include gloves, pads, and disinfectants used in daily care. Technical aids include items like shower stools, anti-decubitus mattresses, bed rails, or wheelchairs. Aids are prescribed or recommended to match your specific needs, and many suppliers handle billing directly with the fund.",
          "notes": [
            "Your care service or GP can suggest what’s appropriate. Many suppliers handle direct billing with your fund."
          ],
          "more": "The monthly limit for consumable care aids is €42 in 2025. For technical aids, the fund generally covers costs; a 10% copayment capped at €25 per item may apply. Your care service, physician, or rehabilitation supplier can document necessity; the fund decides coverage under SGB XI. Direct billing is common for approved items; keep invoices and delivery notes for anything reimbursed."
        },
        {
          "id": "home-modifications",
          "nav": "Home Modifications",
          "title": "Home Modifications (making your home accessible)",
          "text": "Permanent changes at home like a walk-in shower, grab bars, door widening, ramps, or stair lifts can make independent living and safe care possible. These are one-time investments with outsized impact: fewer falls, easier transfers, and less strain on everyone involved.",
          "notes": [
            "Get a cost estimate and submit it to your care fund before work begins. Include photos and a short note on how the change improves safety or independence."
          ],
          "more": "Grants for measures to improve the living environment cover up to €4,180 per measure. If multiple eligible persons live together, the amount can be multiplied up to €16,720 in total. Apply before work begins with cost estimates, a brief justification (how the change improves independence/safety), and photos or a simple plan if helpful. Approval follows SGB XI criteria; your fund may also ask for an assessment or provider quotes."
        },
        {
          "id": "dipa",
          "nav": "DiPA",
          "title": "DiPA (digital care applications)",
          "text": "Digital care applications (DiPA) are approved apps or tools that support daily care at home—think training modules, guidance, or coordination features tailored for care needs. They’re not general wellness apps; they must be listed and meet formal standards.",
          "notes": [
            "Your provider can help select an app and arrange any onboarding. Check whether DiPA are available in your state and listed by BfArM."
          ],
          "more": "Long-term care insurance can cover up to €53 per month for an approved DiPA and related support services. The DiPA directory and the application/assessment process are run by BfArM (Federal Institute for Drugs and Medical Devices). Your fund will confirm eligibility (care level, appropriateness) and explain how to claim ongoing fees or onboarding support by an outpatient provider."
        }
      ],
      "outro": null
    },
    "de": {
      "eyebrow": "Beratung",
      "title": "Entdecken Sie Ihre Rechte als Pflegebedürftige(r)",
      "lead": "Klare, praktische Orientierung zu den Leistungen, die Sie zu Hause nutzen können – von der Tages- oder Nachtpflege über die Kurzzeitpflege bis hin zu Hilfsmitteln, Wohnraumanpassungen und digitalen Pflegeanwendungen.",
      "intro": "Sich im Dschungel der Pflege zurechtzufinden, sollte sich nicht wie ein Labyrinth anfühlen. In Deutschland bietet die Pflegeversicherung unterschiedliche Leistungen an, die von Ihrem Pflegegrad (1–5) und Ihrer Lebenssituation abhängen. Sie können Pflegegeld (direkt an Sie ausgezahlt), Pflegesachleistungen (erbracht durch professionelle Pflegedienste) oder eine Kombination aus beidem erhalten. Einige Budgets werden monatlich bereitgestellt, andere jährlich. Nachfolgend finden Sie zunächst leicht verständliche Zusammenfassungen; öffnen Sie das jeweilige „Mehr erfahren“ für Details und Beträge (Stand 2025).",
      "topics": [
        {
          "id": "relief",
          "nav": "Entlastung",
          "title": "Entlastung (monatliches Budget für Unterstützungsleistungen im Alltag)",
          "text": "Der Entlastungsbetrag ist ein kleines monatliches Budget, das den Alltag erleichtern und pflegenden Angehörigen eine Atempause verschaffen soll. Er kann für anerkannte „Angebote zur Unterstützung im Alltag“ eingesetzt werden, wie etwa Betreuungsgruppen, Hilfe bei Besorgungen und im Haushalt oder die Begleitung zu Terminen. Da dieser Betrag zweckgebunden ist, ersetzt er nicht die eigentliche Pflege, sondern ergänzt sie – er schließt die kleinen, aber wichtigen Lücken, um den Alltag stabil zu halten und Stress zu reduzieren. Ab 2025 steht diese Leistung über alle Pflegegrade hinweg zur Verfügung. In der Regel können Sie Rechnungen zur Erstattung einreichen oder zugelassene Anbieter direkt mit Ihrer Pflegekasse abrechnen lassen.",
          "notes": [
            "Der Entlastungsbetrag ist getrennt vom Pflegegeld oder den Pflegesachleistungen zu betrachten. Nicht genutzte Beträge können in der Regel für eine gewisse Zeit übertragen werden – fragen Sie Ihre Pflegekasse, wie die Übertragungsregelung in diesem Jahr läuft.",
            "Sie können Entlastungsleistungen oft mit der Tages-/Nachtpflege oder Kurzzeitpflege kombinieren, um die Unterstützung in intensiveren Phasen abzurunden."
          ],
          "more": "Der Entlastungsbetrag ist getrennt vom Pflegegeld oder den Pflegesachleistungen zu betrachten und an anerkannte Angebote zweckgebunden (z. B. Angebote zur Unterstützung im Alltag, hauswirtschaftliche Hilfen durch zugelassene Anbieter oder Teile der ambulanten Pflege gemäß § 36 SGB XI). Die Regelungen zur Übertragung von Restguthaben, die Anerkennungskriterien für Anbieter und die Definition von „Unterstützung im Alltag“ variieren je nach Bundesland; Ihre Pflegekasse wendet hierbei den bundesweiten Rahmenvertrag sowie lokale Landeslisten an. Belege und Rechnungen müssen die Art der Leistung sowie die offizielle Anerkennung des Anbieters genau ausweisen; die Erstattung beläuft sich auf bis zu 131 € pro Monat, wobei die Fristen für die rückwirkende Einreichung von Ihrer Pflegekasse festgelegt werden. Die Fahrkosten zur Tagespflege können über die Tages- und Nachtpflege abgerechnet werden und fallen nicht unter den Entlastungsbetrag."
        },
        {
          "id": "care-allowance",
          "nav": "Pflegegeld",
          "title": "Pflegegeld (Geldleistung)",
          "text": "Wenn Sie zu Hause von Familie, Freunden oder anderen nicht-professionellen Helfern gepflegt werden, können Sie sich für ein monatliches Pflegegeld entscheiden. Es wird direkt an Sie ausgezahlt, und Sie entscheiden selbst, wie Sie es an Ihre Pflegeperson weitergeben. Dieser Weg bietet maximale Flexibilität für Familien, die die Pflege selbst organisieren, und kann bei Bedarf mit professionellen Dienstleistungen kombiniert werden.",
          "notes": [
            "Ihr Pflegegrad wird im Rahmen eines Begutachtungstermins festgelegt (gesetzlich: MD; privat: Medicproof). Wenn Sie mit dem Ergebnis nicht einverstanden sind, können Sie Widerspruch einlegen.",
            "Wenn Sie später professionelle Dienste in Anspruch nehmen, können Sie Geld- und Sachleistungen miteinander kombinieren; Ihr Pflegegeld verringert sich dann anteilig entsprechend den genutzten Sachleistungen (eine „Kombinationsleistung“)."
          ],
          "more": "Das Pflegegeld steht Ihnen ab Pflegegrad 2 zur Verfügung. Die monatlichen Beträge für das Jahr 2025 lauten: PG 2: 347 €, PG 3: 599 €, PG 4: 800 € und PG 5: 990 €. Wenn Sie zusätzlich professionelle Pflegedienste in Anspruch nehmen, können Sie die Kombinationsleistung wählen: Ihr Pflegegeld verringert sich dabei anteilig um den Prozentsatz des monatlichen Sachleistungsbudgets, den Sie verbrauchen. Um den Anspruch auf Pflegegeld aufrechtzuerhalten, sind Beratungsbesuche nach § 37 Abs. 3 SGB XI verpflichtend: zweimal pro Jahr bei den Pflegegraden 2–3 und vierteljährlich bei den Pflegegraden 4–5. Diese Besuche werden von zugelassenen Pflegediensten durchgeführt, sind für Sie kostenlos und stellen sicher, dass Ihre Pflegeversorgung sicher und bedarfsgerecht bleibt."
        },
        {
          "id": "in-kind-care",
          "nav": "Pflegesach\u00adleistungen",
          "title": "Pflegesachleistungen (Professionelle Pflege zu Hause)",
          "text": "Pflegesachleistungen bedeuten, dass ein zugelassener ambulanter Pflegedienst Sie zu Hause besucht, um Sie bei der Körperpflege, der Mobilität, der Medikamentenvergabe, der Wundversorgung und ähnlichen Aufgaben zu unterstützen. Die Pflegekasse bezahlt den Dienstleister direkt bis zu einem monatlichen Höchstbetrag. Viele Menschen kombinieren Sachleistungen mit privater Pflege, um eine realistische Wochenstruktur aufzubauen: Profis für medizinische oder zeitkritische Aufgaben, die Familie für den Rest.",
          "notes": [
            "Sie können reine Sachleistungen, reines Pflegegeld oder eine Kombinationsleistung wählen. Je mehr Sachleistungen Sie nutzen, desto weniger Pflegegeld erhalten Sie – und umgekehrt. Ihre Pflegekasse übernimmt die Berechnung und bezahlt den Dienstleister direkt."
          ],
          "more": "Die monatlichen Höchstbeträge für Pflegesachleistungen im Jahr 2025 betragen: PG 2: 796 €, PG 3: 1.497 €, PG 4: 1.859 € und PG 5: 2.299 €. Für den PG 1 gibt es keinen Anspruch auf Pflegesachleistungen. Sie können Pflegegeld und Sachleistungen miteinander kombinieren; die Pflegekasse berechnet Ihr verbleibendes Pflegegeld dabei anteilig auf Basis des Prozentsatzes des Sachleistungsbudgets, den Sie in diesem Monat genutzt haben. Wenn Sie die professionelle Pflegezeit nicht vollständig benötigen, ermöglicht es die 40%-Umwandlungsoption, einen Teil des ungenutzten Sachleistungsbudgets in anerkannte Angebote zur Unterstützung im Alltag (siehe Entlastungsleistungen) zu übertragen. Dies kann administrativ einfacher sein, als viele kleine Einzelrechnungen zur Erstattung einzureichen."
        },
        {
          "id": "short-term-care",
          "nav": "Kurzzeitpflege & Verhinderungs\u00adpflege",
          "title": "Kurzzeitpflege & Verhinderungspflege (wenn eine Pflege zu Hause vorübergehend nicht möglich ist – oder die Pflegeperson eine Auszeit benötigt)",
          "text": "Die Kurz- und Verhinderungspflege überbrückt vorübergehende Engpässe: Erholungsphasen, plötzliche gesundheitliche Veränderungen oder eine Auszeit der Pflegeperson. Je nach Bedarf kann die Unterstützung zu Hause durch eine Ersatzpflegekraft oder in einer Pflegeeinrichtung erfolgen. Der Schwerpunkt liegt auf Kontinuität – damit Sie sicher und gut versorgt sind, während die gewohnte Routine pausiert.",
          "notes": [
            "Seit dem 1. Juli 2025 gibt es ein gemeinsames jährliches Gesamtbudget von bis zu 3.539 € für Verhinderungs- und Kurzzeitpflege für insgesamt bis zu 8 Wochen pro Jahr. Ihre Pflegekasse hilft Ihnen dabei, das Budget je nach Ihrer Situation aufzuteilen."
          ],
          "more": "Seit dem 1. Juli 2025 teilen sich die Verhinderungspflege und die Kurzzeitpflege ein gemeinsames jährliches Gesamtbudget von bis zu 3.539 € für bis zu 8 Wochen pro Kalenderjahr. Sie und Ihr Berater können diesen Topf flexibel zwischen den beiden Unterstützungsformen aufteilen. Bisher komplizierte Übertragungsregeln zwischen den einzelnen Budgets entfallen damit. Für nahe Angehörige, die die Verhinderungspflege übernehmen, erlaubt der Gesetzgeber höhere Erstattungsbeträge, die sich am Pflegegeld orientieren. Wenn Sie eine der beiden Leistungen bereits früher im Jahr in Anspruch genommen haben, werden diese Beträge auf den neuen Jahrestopf angerechnet. Voraussetzung für den Anspruch ist in der Regel Pflegegrad 2 oder höher."
        },
        {
          "id": "day-and-night-care",
          "nav": "Tages- & Nachtpflege",
          "title": "Tages- & Nachtpflege (Strukturierte Unterstützung außerhalb des Zuhauses)",
          "text": "Die Kurz- und Verhinderungspflege überbrückt vorübergehende Engpässe: Erholungsphasen, plötzliche gesundheitliche Veränderungen oder eine Auszeit der Pflegeperson. Je nach Bedarf kann die Unterstützung zu Hause durch eine Ersatzpflegekraft oder in einer Pflegeeinrichtung erfolgen. Der Schwerpunkt liegt auf Kontinuität – damit Sie sicher und gut versorgt sind, während die gewohnte Routine pausiert.",
          "notes": [
            "Der Transport kann häufig organisiert werden; fragen Sie in den Einrichtungen nach den Fahrtrouten. Ihr Entlastungsbetrag kann gegebenenfalls auch eingesetzt werden, um Teile der Tages- oder Nachtpflege von anerkannten Anbietern abzudecken."
          ],
          "more": "Die monatlichen Leistungsbeträge für die Tages- und Nachtpflege (teilstationäre Pflege) im Jahr 2025 betragen: PG 2: 721 €, PG 3: 1.357 €, PG 4: 1.685 € und PG 5: 2.085 €. Der Transport kann häufig direkt über die Einrichtung organisiert werden. Diese Leistung wird nicht auf den Höchstbetrag für ambulante Pflegesachleistungen angerechnet und kann zusätzlich zum Pflegegeld oder der Kombinationsleistung genutzt werden (unter Berücksichtigung der Koordinierungsregeln der Pflegekasse). Ihr Entlastungsbetrag kann gegebenenfalls eingesetzt werden, um Teile der anfallenden Zusatzleistungen abzudecken."
        },
        {
          "id": "care-aids",
          "nav": "Pflegehilfs\u00admittel",
          "title": "Pflegehilfsmittel (Geräte & Verbrauchsprodukte)",
          "text": "Pflegehilfsmittel machen die häusliche Pflege sicherer und reibungsloser. Zu den Verbrauchsmaterialien gehören Handschuhe, Unterlagen und Desinfektionsmittel, die in der täglichen Pflege verwendet werden. Technische Hilfsmittel umfassen Gegenstände wie Duschhocker, Anti-Dekubitus-Matratzen, Bettgitter oder Rollstühle. Hilfsmittel werden passend zu Ihren spezifischen Bedürfnissen verordnet oder empfohlen, und viele Anbieter rechnen direkt mit der Pflegekasse ab.",
          "notes": [
            "Ihr Pflegedienst oder Hausarzt kann Ihnen passende Empfehlungen geben. Viele Anbieter übernehmen die direkte Abrechnung mit Ihrer Pflegekasse."
          ],
          "more": "Der monatliche Höchstbetrag für zum Verbrauch bestimmte Pflegehilfsmittel beträgt 42 € im Jahr 2025. Bei technischen Hilfsmitteln übernimmt die Pflegekasse in der Regel die Kosten; es kann eine Zuzahlung von 10% (maximal jedoch 25 € pro Artikel) anfallen. Ihr Pflegedienst, Arzt oder Sanitätshaus kann die Notwendigkeit bescheinigen; die Pflegekasse entscheidet über die Kostenübernahme gemäß SGB XI. Bei genehmigten Artikeln ist eine direkte Abrechnung üblich; bewahren Sie Rechnungen und Lieferscheine für alle erstatteten Leistungen gut auf."
        },
        {
          "id": "home-modifications",
          "nav": "Wohnraum\u00adanpassung",
          "title": "Wohnraumanpassung (Ihr Zuhause barrierefrei gestalten)",
          "text": "Dauerhafte Veränderungen im Zuhause wie eine ebenerdige Dusche, Haltegriffe, Türverbreiterungen, Rampen oder Treppenlifte ermöglichen ein selbstbestimmtes Leben und eine sichere Pflege. Dies sind einmalige Investitionen mit großer Wirkung: weniger Stürze, Erleichterung beim Umsetzen und weniger Belastung für alle Beteiligten.",
          "notes": [
            "Holen Sie vor Beginn der Arbeiten einen Kostenvoranschlag ein und reichen Sie diesen bei Ihrer Pflegekasse ein. Fügen Sie Fotos und eine kurze Begründung hinzu, wie die Maßnahme die Sicherheit oder Selbstständigkeit verbessert."
          ],
          "more": "Zuschüsse für Maßnahmen zur Verbesserung des Wohnumfeldes (wohnumfeldverbessernde Maßnahmen) betragen bis zu 4.180 € pro Maßnahme. Leben mehrere anspruchsberechtigte Personen zusammen, kann sich der Betrag auf insgesamt bis zu 16.720 € vervielfachen. Stellen Sie den Antrag unbedingt vor Beginn der Arbeiten zusammen mit Kostenvoranschlägen, einer kurzen Begründung (wie die Anpassung die Selbstständigkeit oder Sicherheit verbessert) sowie Fotos oder einer einfachen Skizze, falls hilfreich. Die Genehmigung erfolgt nach den Kriterien des SGB XI; Ihre Pflegekasse kann zudem eine Begutachtung anfordern oder weitere Handwerkerangebote einholen."
        },
        {
          "id": "dipa",
          "nav": "DiPA",
          "title": "DiPA (Digitale Pflegeanwendungen)",
          "text": "Digitale Pflegeanwendungen (DiPA) sind zugelassene Apps oder digitale Anwendungen, die die tägliche Pflege zu Hause unterstützen – wie etwa Schulungsmodule, Anleitungen oder Koordinationsfunktionen, die auf den Pflegebedarf zugeschnitten sind. Es handelt sich dabei nicht um allgemeine Wellness-Apps; sie müssen offiziell gelistet sein und formale Kriterien erfüllen.",
          "notes": [
            "Ihr Pflegedienst kann Sie bei der Auswahl einer App unterstützen und die Einrichtung begleiten. Prüfen Sie, ob DiPA in Ihrem Bundesland verfügbar und im Verzeichnis des BfArM gelistet sind."
          ],
          "more": "Die Pflegeversicherung kann bis zu 53 € pro Monat für eine zugelassene DiPA (Digitale Pflegeanwendung) und damit verbundene Unterstützungsleistungen übernehmen. Das DiPA-Verzeichnis sowie das Antrags- und Prüfverfahren werden vom BfArM (Bundesinstitut für Arzneimittel und Medizinprodukte) verwaltet. Ihre Pflegekasse bestätigt den Anspruch (Pflegegrad, Notwendigkeit) und erklärt Ihnen, wie Sie laufende Gebühren oder die Unterstützung bei der Einführung durch einen ambulanten Pflegedienst geltend machen können."
        }
      ],
      "outro": null
    }
  },
  "careTakerRights": {
    "image": "/images/care/loved-one-intro.jpg",
    "author": "John Doe",
    "date": "2025-09-22",
    "en": {
      "eyebrow": "Consultation",
      "title": "Discover your care rights as a care taker",
      "lead": "This page explains the rights and supports available to informal caregivers in Germany, from monthly relief and social-insurance coverage to paid short absences, longer protected leave, and backup care when you’re away.",
      "intro": "Caring at home is a marathon, not a sprint. German long-term care insurance (Pflegeversicherung) and companion laws give caregivers concrete rights: a monthly relief budget that can lighten everyday tasks, income protection for short, acute care situations, job-protected leave for longer phases, and social-insurance coverage (pension, accident, and—under conditions—unemployment insurance). When you see “Read more,” you’ll find the dense, technical rules and edge cases. The overview below reflects the 2025 framework.",
      "topics": [
        {
          "id": "relief",
          "nav": "Relief",
          "title": "Relief (monthly budget for everyday support)",
          "text": "Relief funding is a small monthly budget that helps keep daily life manageable and gives family caregivers breathing room. It can cover recognized “support in daily life,” such as supervised activities, help with housekeeping and errands, or accompaniment to appointments. It doesn’t replace nursing care; it complements it—plugging the little but important gaps that prevent stress from snowballing. In 2025, this allowance is available across all care levels, and approved providers can often bill the fund directly.",
          "notes": [
            "The relief budget is separate from cash or in-kind care and is purpose-bound to approved services.",
            "Carryover and provider recognition follow federal law with state-level lists; your fund applies both.",
            "Many families combine relief with day/night care or short-term options to stabilize busy periods."
          ],
          "more": "The relief allowance (Entlastungsbetrag, §45b SGB XI) is €131 per month in 2025, identical for all care levels. Eligible uses include “Unterstützung im Alltag” recognized under §45a SGB XI (e.g., group/day offerings, home support, caregiver-relief services). Proof requires invoices or direct billing by an approved provider. Some funds allow a conversion of up to 40% of unused ambulatory in-kind budget into everyday-support services, which then counts in combination calculations. Carryover windows and documentation specifics are set by each fund within the federal framework; ask your fund for the current year’s process."
        },
        {
          "id": "support-allowance",
          "nav": "Support allowance",
          "title": "Support allowance (paid short-term time off)",
          "text": "Acute situations happen: hospital discharge, a sudden deterioration, urgent organization of care. Employees may stay off work for up to 10 working days per calendar year to arrange or ensure care for a close relative—and receive Pflegeunterstützungsgeld, an income-replacement payment from the care fund for that period. This is designed to give you time to stabilize the situation without losing pay.",
          "notes": [
            "Valid for acute care situations; you inform your employer immediately and apply to the care fund.",
            "The payment equals 90% of your net wage loss, but is capped per day by law. In 2025, the cap corresponds to 70% of the daily contribution ceiling, i.e., €128.63 per day maximum."
          ],
          "more": "The legal basis is §2 Pflegezeitgesetz (short-term work absence) and §44a SGB XI (Pflegeunterstützungsgeld). The allowance is granted for up to 10 workdays per calendar year and requires (a) an acute care situation for a close relative as defined by law, (b) your employer’s confirmation of unpaid time off (no parallel entitlement to continued pay), and (c) a brief medical confirmation or proof of need. Calculation: 90% of net wage loss, subject to the daily cap noted above (lump-sum bonuses are excluded). Submit your application to the Pflegekasse of the care recipient with the employer’s certificate; retroactive claims are typically accepted if you notified promptly."
        },
        {
          "id": "during-your-absence",
          "nav": "During your absence",
          "title": "During your absence (respite & coverage while you recover)",
          "text": "Caregivers need breaks, treatment, and recovery too. If you’re temporarily unavailable—because of illness, holiday, or you undergo preventive or rehabilitation treatment—the system provides substitute care at home or short-term inpatient care in a facility so your relative remains safely cared for. From 1 July 2025, the budgets for substitute care and short-term inpatient care are pooled into one annual pot, making planning simpler.",
          "notes": [
            "The shared annual budget from July 2025 is up to €3,539 and up to 56 days per year across substitute and short-term care, allocated flexibly as needed. Your fund confirms the split and eligible options.",
            "Since 1 July 2024, when a caregiver attends inpatient preventive or rehab treatment, the care recipient can be cared for in the same facility (if approved) or nearby, ensuring continuity. Applies from care level 1."
          ],
          "more": "The combined budget (from 1 July 2025) replaces many older transfer rules between Verhinderungspflege (§39 SGB XI) and Kurzzeitpflege (§42 SGB XI). The fund deducts anything already used earlier in the year from the new pot and coordinates providers (outpatient services, private substitutes, or facilities). For inpatient preventive/rehab of the caregiver (§42a SGB XI, effective 1 July 2024), the care recipient’s nursing support can be delivered in the same approved facility or, if not feasible, via an outpatient service or short-term facility nearby for the duration of your stay. Ask your fund about transport, documentation, and any co-payments related to room/board in facilities."
        },
        {
          "id": "social-security",
          "nav": "Social security",
          "title": "Social security (pension, accident & unemployment coverage)",
          "text": "Caregiving is work—and it counts. If you provide non-professional care at home for someone with care level 2 or higher, at least 10 hours per week spread over at least two days, and you’re not employed more than 30 hours/week, your care fund pays pension contributions for you. You are also accident-insured during caregiving. Under conditions—especially if you left employment right before taking up care and aren’t otherwise insured—the care fund also pays contributions to unemployment insurance for the duration of caregiving. You pay no premiums yourself for these coverages.",
          "notes": [
            "Pension insurance (DRV): 2025 contributions credited by the fund correspond to a wage value of roughly €708–€3,745/month, yielding about €6.61–€34.99 in monthly pension per year of care—small numbers that add up over time.",
            "Accident insurance: Automatic, contribution-free coverage via the statutory accident insurers (DGUV) while providing care.",
            "Unemployment insurance: The fund pays contributions if specific prerequisites are met (e.g., you were insured or receiving benefits immediately before caregiving and aren’t otherwise insured during care). Contributions are paid for the caregiving period, protecting your later claim."
          ],
          "more": "Register your caregiving with the Pflegekasse when it begins. For pension insurance, the key thresholds are: care recipient PG2+, at least 10 hours/week on ≥2 days, care in a home setting, and you work ≤30 hours/week elsewhere. Contributions continue until you draw a full old-age pension. Accident insurance covers typical caregiving activities and routes (clarify claims with your local accident insurer). Unemployment insurance contributions are paid by the fund if you interrupted or ended employment directly before caregiving and aren’t otherwise insured; this safeguards later access to unemployment benefits and active labor-market support. Proof and exact contribution bases follow SGB III and annual parameters (e.g., 2025 AV-rate 2.6%; specific monthly base applied by funds)."
        },
        {
          "id": "job-protected-leave",
          "nav": "Job-protected leave",
          "title": "Job-protected leave beyond 10 days (when care lasts longer)",
          "text": "When caregiving becomes a longer phase, German law offers two protected models—often used back-to-back. Pflegezeit allows up to 6 months of full or partial leave; Familienpflegezeit allows up to 24 months at ≥15 working hours/week. In both, you can cushion lost income through a zero-interest federal loan paid in monthly instalments (applied for via BAFzA). Employer-size thresholds and notice periods apply.",
          "notes": [
            "Pflegezeit (up to 6 months): Full or partial leave; job protection applies (details depend on employer size and notification rules). Loan available via BAFzA.",
            "Familienpflegezeit (up to 24 months): Reduce to ≥15 hours/week; job protection at employers with >25 employees; BAFzA loan can cover around half of your net shortfall (you choose the amount within limits)."
          ],
          "more": "These leave rights come from the Pflegezeitgesetz (PflegeZG) and the Familienpflegezeitgesetz (FPfZG). The 10-day acute absence with Pflegeunterstützungsgeld is separate and can precede a longer leave. Loans are interest-free, paid monthly, and repaid in instalments after the leave; hardship arrangements and partial waivers are defined in program rules. In small firms without a statutory entitlement, voluntary agreements are possible—and the BAFzA loan can still be granted. Observe announcement deadlines (up to 3 months before Familienpflegezeit); your fund or care counseling can check the best sequence."
        },
        {
          "id": "training-and-counseling",
          "nav": "Training & counseling",
          "title": "Training & counseling (free and practical)",
          "text": "You don’t need to invent care from scratch. Care counseling is available via your fund, and free caregiver training is a legal entitlement. Courses—online or in-person—teach safe transfers, skin care, nutrition, medication workflows, and stress management, so you can protect your relative and yourself.",
          "notes": [
            "Under §45 SGB XI, funds must provide free courses for family caregivers and volunteers; many organizations deliver them under contract with the funds (including online formats). Ask your fund for recognized providers and whether home-based instruction is possible in your situation. Combine training with a relief or substitute-care arrangement to make attendance feasible."
          ],
          "more": null
        }
      ],
      "outro": "Rules here reflect 2025 federal guidance. Your Pflegekasse remains the hub for eligibility, paperwork, and provider recognition. If you’d like us to translate your situation into the right mix of budgets, leave options, and insurance coverage, we can help you map it step-by-step and prepare the forms."
    },
    "de": {
      "eyebrow": "Beratung",
      "title": "Entdecken Sie Ihre Rechte als Pflegeperson",
      "lead": "Diese Seite erläutert die Rechte und Unterstützungsangebote für private Pflegepersonen in Deutschland – vom monatlichen Entlastungsbetrag und dem Sozialversicherungsschutz bis hin zu bezahlten Kurzzeit-Freistellungen, längerem kündigungsgeschützten Pflegeurlaub und Ersatzpflege bei eigener Verhinderung.",
      "intro": "Die Pflege zu Hause ist ein Marathon, kein Sprint. Die deutsche Pflegeversicherung und die begleitenden Gesetze räumen Pflegepersonen konkrete Rechte ein: ein monatliches Entlastungsbudget zur Erleichterung von Alltagsaufgaben, Lohnersatzleistungen für kurze, akute Pflegesituationen, kündigungsgeschützte Freistellungen für längere Phasen sowie sozialen Absicherungsschutz (Renten-, Unfall- und unter bestimmten Voraussetzungen Arbeitslosenversicherung). Unter den Schaltflächen „Mehr erfahren“ finden Sie die detaillierten rechtlichen Regelungen und Sonderfälle. Die folgende Übersicht spiegelt die Rahmenbedingungen für das Jahr 2025 wider.",
      "topics": [
        {
          "id": "relief",
          "nav": "Entlastung",
          "title": "Entlastung (monatliches Budget für Unterstützungsleistungen im Alltag)",
          "text": "Der Entlastungsbetrag ist ein kleines monatliches Budget, das hilft, den Alltag bewältigbar zu gestalten, und pflegenden Angehörigen Freiräume schafft. Er kann für anerkannte „Angebote zur Unterstützung im Alltag“ eingesetzt werden, wie etwa Betreuungsgruppen, Hilfen im Haushalt und bei Besorgungen oder die Begleitung zu Terminen. Er ersetzt nicht die medizinische oder Grundpflege, sondern ergänzt diese – er schließt die kleinen, aber wichtigen Lücken, damit Belastungen nicht überhandnehmen. Im Jahr 2025 steht diese Leistung über alle Pflegegrade hinweg zur Verfügung, und zugelassene Anbieter können oft direkt mit der Pflegekasse abrechnen.",
          "notes": [
            "Der Entlastungsbetrag ist unabhängig vom Pflegegeld oder den Pflegesachleistungen und zweckgebunden für anerkannte Dienstleistungen zu verwenden.",
            "Die Übertragbarkeit von Restguthaben und die Anerkennung von Dienstleistern richten sich nach Bundesrecht in Kombination mit den jeweiligen Landeslisten; Ihre Pflegekasse berücksichtigt beide Vorgaben.",
            "Viele Familien kombinieren den Entlastungsbetrag mit der Tages-/Nachtpflege oder der Kurzzeitpflege, um intensive Pflegephasen stabil abzusichern."
          ],
          "more": "Der Entlastungsbetrag (§ 45b SGB XI) beträgt im Jahr 2025 monatlich 131 € und ist für alle Pflegegrade identisch. Zu den erstattungsfähigen Leistungen gehören nach § 45a SGB XI anerkannte Angebote zur „Unterstützung im Alltag“ (z. B. Gruppen- oder Tagesangebote, Alltags- und Haushaltshilfen sowie Angebote zur Entlastung von Pflegepersonen). Als Nachweis sind Rechnungen oder eine direkte Abrechnung durch einen zugelassenen Leistungserbringer erforderlich. Zudem besteht die Möglichkeit, bis zu 40% des nicht genutzten Budgets für ambulante Pflegesachleistungen in Angebote zur Unterstützung im Alltag umzuwandeln (dies wird dann bei der Berechnung der Kombinationsleistung entsprechend berücksichtigt). Die Fristen für die Übertragung von Restguthaben sowie spezifische Vorgaben zur Dokumentation werden von den jeweiligen Pflegekassen innerhalb des bundesweiten Rahmenvertrags festgelegt; erkundigen Sie sich bei Ihrer Pflegekasse nach dem aktuellen Verfahren für das laufende Jahr."
        },
        {
          "id": "support-allowance",
          "nav": "Unterstützungs\u00adleistung",
          "title": "Unterstützungsleistung (bezahlte kurzzeitige Freistellung)",
          "text": "Akute Situationen kommen vor: Krankenhausentlassung, eine plötzliche Verschlechterung, dringende Organisation der Pflege. Arbeitnehmer können sich bis zu 10 Arbeitstage pro Kalenderjahr von der Arbeit freistellen lassen, um die Pflege eines nahen Angehörigen zu organisieren oder sicherzustellen – und erhalten für diesen Zeitraum Pflegeunterstützungsgeld, eine Entgeltersatzleistung von der Pflegekasse. Dies soll Ihnen Zeit geben, die Situation zu stabilisieren, ohne einen Verdienstausfall zu erleiden.",
          "notes": [
            "Gilt für akute Pflegesituationen; Sie informieren Ihren Arbeitgeber unverzüglich und beantragen die Leistung bei der Pflegekasse.",
            "Die Leistung entspricht 90% Ihres Nettoarbeitsentgelts, ist jedoch gesetzlich pro Tag gedeckelt. Im Jahr 2025 entspricht der Höchstbetrag 70% der täglichen Beitragsbemessungsgrenze, d. h. maximal 128,63 € pro Tag."
          ],
          "more": "Die gesetzliche Grundlage bilden § 2 des Pflegezeitgesetzes (kurzzeitige Arbeitsverhinderung) und § 44a SGB XI (Pflegeunterstützungsgeld). Die Leistung wird für bis zu 10 Arbeitstage pro Kalenderjahr gewährt und setzt voraus: (a) eine akute Pflegesituation eines nahen Angehörigen im Sinne des Gesetzes, (b) die Bestätigung Ihres Arbeitgebers über eine unbezahlte Freistellung (es darf kein paralleler Anspruch auf Entgeltfortzahlung bestehen) sowie (c) eine kurze ärztliche Bescheinigung oder einen entsprechenden Nachweis der Pflegebedürftigkeit. Die Berechnung beläuft sich auf 90 % des ausgefallenen Nettoarbeitsentgelts, vorbehaltlich des oben genannten Höchstbetrags pro Tag (Einmalzahlungen sind hierbei ausgeschlossen). Reichen Sie Ihren Antrag zusammen mit der Entgeltbescheinigung des Arbeitgebers bei der Pflegekasse des Pflegebedürftigen ein; eine rückwirkende Antragstellung wird in der Regel akzeptiert, sofern die Mitteilung rechtzeitig und unverzüglich erfolgt ist."
        },
        {
          "id": "during-your-absence",
          "nav": "Während Ihrer Abwesenheit",
          "title": "Während Ihrer Abwesenheit (Entlastung & Absicherung während Ihrer Erholung)",
          "text": "Auch Pflegepersonen brauchen Pausen, Behandlungen und Erholung. Wenn Sie vorübergehend verhindert sind – wegen Krankheit, Urlaub oder einer Vorsorge- bzw. Rehabilitationsmaßnahme –, stellt das System eine Verhinderungspflege zu Hause oder eine Kurzzeitpflege in einer stationären Einrichtung bereit, damit Ihr Angehöriger weiterhin sicher versorgt ist. Ab dem 1. Juli 2025 werden die Budgets für Verhinderungspflege und Kurzzeitpflege in einem gemeinsamen jährlichen Gesamttopf zusammengefasst, was die Planung vereinfacht.",
          "notes": [
            "Das gemeinsame Jahresbudget ab Juli 2025 beträgt bis zu 3.539 € und bis zu 56 Tage pro Jahr für die Verhinderungs- und Kurzzeitpflege, die je nach Bedarf flexibel aufgeteilt werden können. Ihre Pflegekasse bestätigt die Aufteilung und die wählbaren Optionen.",
            "Seit dem 1. Juli 2024 kann der Pflegebedürftige während einer stationären Vorsorge- oder Rehabilitationsmaßnahme der Pflegeperson in derselben Einrichtung (falls zugelassen) oder in der Nähe versorgt werden, um die Kontinuität zu gewährleisten. Gilt ab Pflegegrad 1."
          ],
          "more": "Das kombinierte Budget (ab 1. Juli 2025) ersetzt viele der alten Übertragungsregelungen zwischen der Verhinderungspflege (§ 39 SGB XI) und der Kurzzeitpflege (§ 42 SGB XI). Die Pflegekasse zieht bereits früher im Jahr genutzte Beträge vom neuen Topf ab und koordiniert die verschiedenen Leistungserbringer (ambulante Pflegedienste, private Ersatzpflegekräfte oder stationäre Einrichtungen). Bei einer stationären Vorsorge- oder Rehabilitationsmaßnahme der Pflegeperson (§ 42a SGB XI, in Kraft seit dem 1. Juli 2024) kann die pflegerische Versorgung des Pflegebedürftigen in derselben zugelassenen Einrichtung stattfinden oder, falls dies nicht möglich ist, für die Dauer Ihres Aufenthalts über einen ambulanten Dienst oder eine Kurzzeitpflegeeinrichtung in der Nähe organisiert werden. Erkundigen Sie sich bei Ihrer Pflegekasse nach den Transportkosten, notwendigen Nachweisen und etwaigen Zuzahlungen für Unterkunft und Verpflegung in den Einrichtungen."
        },
        {
          "id": "social-security",
          "nav": "Soziale Absicherung",
          "title": "Soziale Absicherung (Renten-, Unfall- und Arbeitslosenversicherung)",
          "text": "Pflegen ist Arbeit – und sie zählt. Wenn Sie jemanden mit Pflegegrad 2 oder höher ehrenamtlich zu Hause pflegen, und zwar an mindestens 10 Stunden pro Woche verteilt auf mindestens zwei Tage, und Ihre eigene Erwerbstätigkeit daneben nicht mehr als 30 Stunden pro Woche beträgt, zahlt Ihre Pflegekasse Rentenversicherungsbeiträge für Sie. Zudem sind Sie während der Pflegetätigkeit unfallversichert. Unter bestimmten Voraussetzungen – insbesondere wenn Sie unmittelbar vor Beginn der Pflege aus dem Beruf ausgeschieden sind und während der Pflege nicht anderweitig versichert sind – zahlt die Pflegekasse auch Beiträge zur Arbeitslosenversicherung für die Dauer der Pflegetätigkeit. Für diese Absicherungen zahlen Sie selbst keine Beiträge.",
          "notes": [
            "Rentenversicherung (DRV): Die im Jahr 2025 von der Kasse gutgeschriebenen Beiträge entsprechen einem Entgeltwert von rund 708 € bis 3.745 € pro Monat, was einer monatlichen Rentensteigerung von ca. 6,61 € bis 34,99 € pro Pflegejahr entspricht – kleine Beträge, die sich im Laufe der Zeit summieren.",
            "Unfallversicherung: Automatischer, beitragsfreier Schutz über die gesetzlichen Unfallversicherungsträger (DGUV) während der Ausübung der Pflege.",
            "Arbeitslosenversicherung: Die Pflegekasse zahlt Beiträge, wenn bestimmte Voraussetzungen erfüllt sind (z. B. wenn Sie unmittelbar vor der Pflegetätigkeit versichert waren oder Leistungen bezogen haben und während der Pflege nicht anderweitig versichert sind). Die Beiträge werden für den Zeitraum der Pflegetätigkeit gezahlt, um Ihren späteren Anspruch zu schützen."
          ],
          "more": "Melden Sie Ihre Pflegetätigkeit direkt zu Beginn bei der Pflegekasse an. Für die Rentenversicherung gelten folgende wesentliche Voraussetzungen: Der Pflegebedürftige hat mindestens Pflegegrad 2, die Pflege erfolgt an mindestens 10 Stunden pro Woche verteilt auf mindestens 2 Tage in häuslicher Umgebung, und Ihre eigene Erwerbstätigkeit außerhalb der Pflege beträgt maximal 30 Stunden pro Woche. Die Beitragszahlungen laufen weiter, bis Sie eine reguläre Altersvollrente beziehen. Die gesetzliche Unfallversicherung deckt typische Pflegetätigkeiten und die dazugehörigen Wege ab (klären Sie Leistungsansprüche direkt mit Ihrem zuständigen Unfallversicherungsträger). Die Beiträge zur Arbeitslosenversicherung werden von der Pflegekasse übernommen, wenn Sie Ihre Beschäftigung unmittelbar vor Beginn der Pflegetätigkeit unterbrochen oder beendet haben und nicht anderweitig versichert sind; dies sichert Ihren späteren Anspruch auf Arbeitslosengeld und Maßnahmen der aktiven Arbeitsmarktpolitik. Der Nachweis und die genauen Berechnungsgrundlagen richten sich nach dem SGB III sowie den jährlichen Kenngrößen (z. B. Beitragssatz zur Arbeitslosenversicherung 2025: 2,6 %; die genaue monatliche Bemessungsgrundlage wird von den Kassen angewendet)."
        },
        {
          "id": "job-protected-leave",
          "nav": "Kündigungs\u00adgeschützte Freistellung",
          "title": "Kündigungsgeschützte Freistellung über 10 Tage hinaus (wenn die Pflege länger andauert)",
          "text": "Wenn die Pflege zu einer längeren Phase wird, bietet das deutsche Recht zwei geschützte Modelle – die oft direkt nacheinander genutzt werden. Die Pflegezeit ermöglicht eine bis zu 6-monatige vollständige oder teilweise Freistellung; die Familienpflegezeit erlaubt bis zu 24 Monate bei einer wöchentlichen Arbeitszeit von mindestens 15 Stunden. In beiden Fällen können Sie den Einkommensausfall durch ein zinsloses Bundesdarlehen abfedern, das in monatlichen Raten ausgezahlt wird (zu beantragen über das BAFzA). Es gelten Schwellenwerte für die Betriebsgröße sowie Ankündigungsfristen.",
          "notes": [
            "Pflegezeit (bis zu 6 Monate): Vollständige oder teilweise Freistellung; es besteht Sonderkündigungsschutz (Details hängen von der Betriebsgröße und den Ankündigungsregeln ab). Ein zinsloses Darlehen kann über das BAFzA beantragt werden.",
            "Familienpflegezeit (bis zu 24 Monate): Reduzierung der wöchentlichen Arbeitszeit auf mindestens 15 Stunden; Kündigungsschutz gilt bei Arbeitgebern mit mehr als 25 Beschäftigten; das BAFzA-Darlehen kann rund die Hälfte Ihres Nettoausfalls abdecken (Sie wählen den Betrag innerhalb bestimmter Grenzen)."
          ],
          "more": "Diese Freistellungsrechte ergeben sich aus dem Pflegezeitgesetz (PflegeZG) und dem Familienpflegezeitgesetz (FPfZG). Die 10-tägige akute Arbeitsverhinderung mit Anspruch auf Pflegeunterstützungsgeld ist separat zu betrachten und kann einer längeren Freistellung vorausgehen. Die Darlehen sind zinslos, werden monatlich ausgezahlt und nach dem Ende der Freistellung in Raten zurückgezahlt; Härtefallregelungen und Optionen auf einen Teilerlass sind in den Richtlinien des Programms festgelegt. In kleineren Betrieben ohne gesetzlichen Anspruch sind freiwillige Vereinbarungen möglich – und das BAFzA-Darlehen kann dennoch gewährt werden. Beachten Sie die Ankündigungsfristen (bis zu 3 Monate vor der Familienpflegezeit); Ihre Pflegekasse oder eine Pflegeberatung kann die für Sie optimale Reihenfolge prüfen."
        },
        {
          "id": "training-and-counseling",
          "nav": "Schulung & Beratung",
          "title": "Schulung & Beratung (kostenlos und praxisnah)",
          "text": "Sie müssen das Rad bei der Pflege nicht neu erfinden. Eine Pflegeberatung steht Ihnen über Ihre Kasse zur Verfügung, und der Anspruch auf kostenlose Pflegekurse ist gesetzlich verankert. Die Kurse – online oder in Präsenz – vermitteln praktisches Wissen über rückenschonendes Bewegen (Transfers), Hautpflege, Ernährung, Medikamentenabläufe und Stressbewältigung, damit Sie Ihren Angehörigen und sich selbst schützen können.",
          "notes": [
            "Gemäß § 45 SGB XI müssen die Pflegekassen kostenlose Kurse für pflegende Angehörige und Ehrenamtliche anbieten; viele Organisationen führen diese im Auftrag der Kassen durch (auch in Online-Formaten). Fragen Sie Ihre Pflegekasse nach anerkannten Anbietern und ob in Ihrer Situation eine Schulung in der häuslichen Umgebung möglich ist. Kombinieren Sie die Schulung am besten mit Entlastungs- oder Verhinderungspflege, um sich die Teilnahme zeitlich zu erleichtern."
          ],
          "more": null
        }
      ],
      "outro": "Die hier dargestellten Regelungen spiegeln die gesetzlichen Vorgaben von 2025 wider. Ihre Pflegekasse bleibt die zentrale Anlaufstelle für Ansprüche, Formalitäten und die Anerkennung von Dienstleistern. Wenn Sie Unterstützung dabei wünschen, Ihre persönliche Situation auf die richtige Kombination aus Budgets, Freistellungsoptionen und Versicherungsschutz abzustimmen, helfen wir Ihnen gerne dabei, dies Schritt für Schritt zu planen und die Anträge vorzubereiten."
    }
  }
};

/** Page text and the post for a route key ("careReceiverRights" / "careTakerRights"). */
export function getRightsPost(key, lang) {
  const post = rightsPosts[key];
  const l = lang === "en" ? "en" : "de";
  return { ...rightsPages[l], ...post[l], image: post.image, author: post.author, date: post.date };
}
