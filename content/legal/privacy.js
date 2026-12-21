/* Privacy policy (Art. 13 GDPR) for what this site does: no tracking, no
   third-party content, own fonts, server logs, contact by phone / email / form,
   feedback by email, job applications. When a form gets a backend or a service
   is added (map, video, statistics), this text has to change with it. */

export const privacy = {
  de: (f) => ({
    metaTitle: "Datenschutzerklärung",
    title: "Datenschutz\u00ADerklärung", // soft hyphen: narrow phones
    lead: "Hier erfahren Sie, welche personenbezogenen Daten wir beim Besuch dieser Website und bei der Kontaktaufnahme verarbeiten, wozu wir das tun und welche Rechte Sie haben.",
    sections: [
      {
        title: "Das Wichtigste in Kürze",
        body: [
          [
            "Wir verwenden keine Analyse-, Werbe- oder Social-Media-Dienste und setzen beim Besuch der Website keine Cookies.",
            "Schriften, Bilder und Karten laden wir von unserer eigenen Website, nicht von anderen Anbietern.",
            "Beim Aufruf der Website fallen technisch notwendige Server-Protokolle an.",
            "Angaben, die Sie uns senden, verwenden wir nur für Ihr Anliegen oder Ihre Bewerbung.",
          ],
        ],
      },
      { title: "Verantwortlicher", body: ["Verantwortlich für die Datenverarbeitung auf dieser Website ist:", { facts: [["Unternehmen", f.name], ["Anschrift", `${f.street}, ${f.city}`], ["Telefon", f.phone], ["E-Mail", f.email]] }] },
      ...(f.dataProtectionOfficer === false ? [] : [{ title: "Datenschutzbeauftragte Person", body: [f.dataProtectionOfficer ? { facts: [...(f.dataProtectionOfficer.name ? [["Name", f.dataProtectionOfficer.name]] : []), ["E-Mail", `[${f.dataProtectionOfficer.email}](mailto:${f.dataProtectionOfficer.email})`], ["Telefon", `[${f.dataProtectionOfficer.phone}](tel:${f.dataProtectionOfficer.phone.replace(/\s/g, "")})`]] } : "[[Kontaktdaten der oder des Datenschutzbeauftragten]]"] }]),
      {
        title: "Besuch der Website und Server-Protokolle",
        body: [
          "Wenn Sie unsere Website aufrufen, übermittelt Ihr Browser technische Daten an den Server. Diese werden in Protokolldateien gespeichert:",
          ["IP-Adresse", "Datum und Uhrzeit des Zugriffs", "aufgerufene Adresse, Statuscode und übertragene Datenmenge", "zuvor besuchte Seite, falls Ihr Browser sie übermittelt", "Browsertyp und Betriebssystem"],
          "Wir brauchen diese Daten, um die Website auszuliefern, Störungen zu beheben und Angriffe abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist der sichere und zuverlässige Betrieb der Website. Wir führen die Protokolle nicht mit anderen Daten zusammen.",
          `Die Protokolle werden ${f.logDays ? `spätestens nach ${f.logDays} Tagen` : "nach [[Anzahl Tage laut Hosting-Anbieter]]"} gelöscht. Länger bewahren wir sie nur auf, wenn das zur Aufklärung eines konkreten Sicherheitsvorfalls nötig ist.`,
        ],
      },
      {
        title: "Hosting",
        body: [
          `Die Website liegt auf Servern der ${f.host.name}, ${f.host.address}. Der Anbieter verarbeitet Daten in unserem Auftrag und nach unseren Weisungen. Grundlage dafür ist ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.`,
          "Die Übertragung zwischen Ihrem Browser und der Website ist mit TLS verschlüsselt. Sie erkennen das an „https://“ in der Adresszeile.",
        ],
      },
      { title: "Cookies und lokaler Speicher", body: [`Besuchern der Website setzen wir keine Cookies. Ändern Sie eine Einstellung im Menü „Barrierefreiheit“, speichert Ihr Browser diese Auswahl lokal auf Ihrem Gerät. Sie wird nicht an uns übertragen. Rechtsgrundlage für das Speichern ist § 25 Abs. 2 Nr. 2 TDDDG. Einzelheiten stehen in unserer [Cookie-Richtlinie](${f.link("cookies")}).`] },
      {
        title: "Kontakt per Telefon, E-Mail oder Formular",
        body: [
          "Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben, um Ihr Anliegen zu bearbeiten. Im Kontaktformular sind das Vorname, Nachname, E-Mail-Adresse und Ihre Nachricht. Alle vier Angaben sind erforderlich, damit wir Ihnen antworten können.",
          "Die Formularangaben werden verschlüsselt übertragen und [[Übermittlungsweg und Speicherort ergänzen, sobald das Formular angeschlossen ist]].",
          "Geht es um eine Pflegeleistung oder einen möglichen Vertrag, ist die Rechtsgrundlage Art. 6 Abs. 1 Buchst. b DSGVO. Bei allen anderen Anfragen ist es Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse ist es, Ihre Anfrage zu beantworten.",
          { box: "Bitte senden Sie uns über das Formular oder per E-Mail keine Angaben zu Krankheiten, Diagnosen oder Medikamenten. Rufen Sie uns dafür lieber an. Eine normale E-Mail ist auf ihrem Weg zu uns in der Regel nicht durchgehend verschlüsselt." },
          "Teilen Sie uns dennoch Gesundheitsdaten mit, weil sie für Ihre Pflegeanfrage wichtig sind, verarbeiten wir sie auf Grundlage von Art. 9 Abs. 2 Buchst. h und Abs. 3 DSGVO in Verbindung mit § 22 Abs. 1 Nr. 1 Buchst. b BDSG. Unsere Beschäftigten sind zur Verschwiegenheit verpflichtet.",
          "Wir löschen Ihre Anfrage, sobald Ihr Anliegen abschließend geklärt ist und keine gesetzlichen Aufbewahrungspflichten bestehen.",
        ],
      },
      {
        title: "Feedback-Formular",
        body: [
          `Unser [Feedback-Formular](${f.link("feedback")}) überträgt keine Daten an die Website. Es öffnet Ihr E-Mail-Programm mit einer vorbereiteten Nachricht. Erst wenn Sie diese E-Mail absenden, erhalten wir Ihre Angaben und Ihre E-Mail-Adresse.`,
          "Wir nutzen sie, um Ihr Feedback zu bearbeiten und unsere Angebote zu verbessern. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO.",
        ],
      },
      {
        title: "Bewerbungen",
        body: [
          "Bewerben Sie sich bei uns, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, die gewünschte Stelle, Ihre Nachricht und die Unterlagen, die Sie uns senden. Zugang haben nur Personen, die am Auswahlverfahren beteiligt sind.",
          "Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO in Verbindung mit § 26 Abs. 1 BDSG. Enthält Ihre Bewerbung besondere Kategorien personenbezogener Daten, etwa Angaben zu einer Schwerbehinderung, verarbeiten wir sie nach Art. 9 Abs. 2 Buchst. b DSGVO und § 26 Abs. 3 BDSG. Bitte senden Sie uns solche Angaben nur, wenn sie für die Bewerbung nötig sind.",
          "Kommt es nicht zu einer Einstellung, löschen wir Ihre Unterlagen spätestens sechs Monate nach Abschluss des Verfahrens. Diese Frist brauchen wir, um uns gegen mögliche Ansprüche nach dem Allgemeinen Gleichbehandlungsgesetz verteidigen zu können (Art. 6 Abs. 1 Buchst. f DSGVO).",
          `Wenn Sie ausdrücklich zustimmen, bewahren wir Ihre Bewerbung zwölf Monate für künftige Stellen auf (Art. 6 Abs. 1 Buchst. a DSGVO). Diese Einwilligung ist freiwillig. Sie können sie jederzeit widerrufen, zum Beispiel per E-Mail an ${f.email}.`,
        ],
      },
      { title: "Links zu anderen Websites", body: ["Wir verlinken auf Websites unserer Partnerunternehmen und anderer Anbieter. Daten werden dorthin erst übertragen, wenn Sie einen Link anklicken. Für die Verarbeitung auf diesen Websites sind die jeweiligen Betreiber verantwortlich."] },
      {
        title: "Empfänger und Übermittlung in andere Länder",
        body: [
          "Innerhalb unseres Unternehmens erhalten nur die Personen Ihre Daten, die sie für ihre Aufgabe brauchen. Dienstleister wie unser Hosting-Anbieter erhalten Daten nur im nötigen Umfang. An andere Stellen geben wir Daten nur weiter, wenn Sie eingewilligt haben oder eine gesetzliche Grundlage besteht.",
          "Über diese Website übermitteln wir keine personenbezogenen Daten in Länder außerhalb der Europäischen Union und des Europäischen Wirtschaftsraums.",
        ],
      },
      { title: "Speicherdauer", body: ["Soweit oben keine andere Frist genannt ist, löschen wir personenbezogene Daten, sobald sie für ihren Zweck nicht mehr nötig sind. Gesetzliche Aufbewahrungspflichten, etwa aus Handels- oder Steuerrecht, bleiben unberührt."] },
      {
        title: "Ihre Rechte",
        body: [
          "Sie haben uns gegenüber folgende Rechte:",
          ["Auskunft über Ihre Daten (Art. 15 DSGVO)", "Berichtigung unrichtiger Daten (Art. 16 DSGVO)", "Löschung (Art. 17 DSGVO)", "Einschränkung der Verarbeitung (Art. 18 DSGVO)", "Datenübertragbarkeit (Art. 20 DSGVO)", "Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)"],
          { box: "**Widerspruchsrecht (Art. 21 DSGVO):** Verarbeiten wir Ihre Daten auf Grundlage eines berechtigten Interesses (Art. 6 Abs. 1 Buchst. f DSGVO), können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten Ihre Daten dann nicht mehr, es sei denn, wir haben zwingende schutzwürdige Gründe oder brauchen die Daten für Rechtsansprüche." },
          `Schreiben Sie uns dazu an ${f.email} oder per Post an die oben genannte Anschrift.`,
        ],
      },
      {
        title: "Beschwerde bei der Aufsichtsbehörde",
        body: [
          "Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist:",
          { facts: [["Behörde", f.authorities.dataProtection.name], ["Anschrift", f.authorities.dataProtection.address], ["Telefon", f.authorities.dataProtection.phone], ["E-Mail", `[${f.authorities.dataProtection.email}](mailto:${f.authorities.dataProtection.email})`], ["Website", `[datenschutz.hessen.de](${f.authorities.dataProtection.url})`]] },
        ],
      },
      { title: "Pflicht zur Angabe und automatisierte Entscheidungen", body: ["Sie sind nicht verpflichtet, uns Daten zu geben. Ohne die als erforderlich gekennzeichneten Angaben können wir Ihre Anfrage oder Bewerbung aber nicht bearbeiten. Automatisierte Entscheidungen einschließlich Profiling (Art. 22 DSGVO) finden nicht statt."] },
      { title: "Datenschutz in der Pflege", body: ["Diese Erklärung gilt für die Website. Wenn wir Sie pflegen, erhalten Sie mit dem Pflegevertrag gesonderte Informationen darüber, wie wir Ihre Daten verarbeiten."] },
      { title: "Änderungen", body: ["Wir passen diese Erklärung an, wenn sich die Website oder die Rechtslage ändert. Es gilt die hier veröffentlichte Fassung."] },
    ],
  }),
  en: (f) => ({
    metaTitle: "Privacy Policy",
    title: "Privacy Policy",
    lead: "This page explains which personal data we process when you visit this website or contact us, why we do so and what rights you have. The German version is authoritative.",
    sections: [
      {
        title: "The essentials",
        body: [
          [
            "We use no analytics, advertising or social media services and set no cookies when you visit the website.",
            "Fonts, images and maps are loaded from our own website, not from other providers.",
            "Technically necessary server logs are created when the website is accessed.",
            "We use the information you send us only for your request or your application.",
          ],
        ],
      },
      { title: "Controller", body: ["The controller for data processing on this website is:", { facts: [["Company", f.name], ["Address", `${f.street}, ${f.city}, Germany`], ["Phone", f.phone], ["Email", f.email]] }] },
      ...(f.dataProtectionOfficer === false ? [] : [{ title: "Data protection officer", body: [f.dataProtectionOfficer ? { facts: [...(f.dataProtectionOfficer.name ? [["Name", f.dataProtectionOfficer.name]] : []), ["Email", `[${f.dataProtectionOfficer.email}](mailto:${f.dataProtectionOfficer.email})`], ["Phone", `[${f.dataProtectionOfficer.phone}](tel:${f.dataProtectionOfficer.phone.replace(/\s/g, "")})`]] } : "[[contact details of the data protection officer]]"] }]),
      {
        title: "Visiting the website and server logs",
        body: [
          "When you open our website, your browser sends technical data to the server. It is stored in log files:",
          ["IP address", "date and time of access", "address requested, status code and amount of data transferred", "previously visited page, if your browser sends it", "browser type and operating system"],
          "We need this data to deliver the website, fix faults and fend off attacks. The legal basis is Art. 6 (1) (f) GDPR. Our legitimate interest is the secure and reliable operation of the website. We do not combine the logs with other data.",
          `The logs are deleted ${f.logDays ? `after ${f.logDays} days at the latest` : "after [[number of days according to the hosting provider]]"}. We keep them longer only if this is needed to investigate a specific security incident.`,
        ],
      },
      {
        title: "Hosting",
        body: [
          `The website is hosted on servers of ${f.host.name}, ${f.host.address}, Germany. The provider processes data on our behalf and on our instructions under a data processing agreement in accordance with Art. 28 GDPR.`,
          "Communication between your browser and the website is encrypted with TLS. You can tell by “https://” in the address bar.",
        ],
      },
      { title: "Cookies and local storage", body: [`We set no cookies for visitors. If you change a setting in the “Accessibility” menu, your browser stores this choice locally on your device. It is not sent to us. The legal basis for storing it is section 25 (2) no. 2 TDDDG. Details are in our [Cookie Policy](${f.link("cookies")}).`] },
      {
        title: "Contact by phone, email or form",
        body: [
          "If you contact us, we process your information in order to deal with your request. In the contact form, this is your first name, last name, email address and message. All four are required so that we can reply to you.",
          "The form data is transmitted in encrypted form and [[add how it is sent and where it is stored once the form is connected]].",
          "If your request concerns a care service or a possible contract, the legal basis is Art. 6 (1) (b) GDPR. For all other requests it is Art. 6 (1) (f) GDPR. Our legitimate interest is answering your request.",
          { box: "Please do not send us details of illnesses, diagnoses or medication through the form or by email. Please call us instead. An ordinary email is usually not encrypted all the way to us." },
          "If you nevertheless give us health data because it matters for your care request, we process it on the basis of Art. 9 (2) (h) and (3) GDPR in conjunction with section 22 (1) no. 1 (b) of the German Federal Data Protection Act (BDSG). Our staff are bound to confidentiality.",
          "We delete your request as soon as it has been fully dealt with and no statutory retention obligations apply.",
        ],
      },
      {
        title: "Feedback form",
        body: [
          `Our [feedback form](${f.link("feedback")}) does not send any data to the website. It opens your email program with a prepared message. We receive your information and your email address only when you send that email.`,
          "We use it to deal with your feedback and improve our services. The legal basis is Art. 6 (1) (f) GDPR.",
        ],
      },
      {
        title: "Job applications",
        body: [
          "If you apply for a job with us, we process your name, your email address, the position you are interested in, your message and the documents you send us. Only people involved in the selection process have access.",
          "The legal basis is Art. 6 (1) (b) GDPR in conjunction with section 26 (1) BDSG. If your application contains special categories of personal data, such as information about a severe disability, we process it under Art. 9 (2) (b) GDPR and section 26 (3) BDSG. Please send us such information only if it is necessary for the application.",
          "If you are not hired, we delete your documents no later than six months after the process has ended. We need this period to be able to defend ourselves against possible claims under the German General Equal Treatment Act (Art. 6 (1) (f) GDPR).",
          `If you expressly agree, we keep your application for twelve months for future positions (Art. 6 (1) (a) GDPR). This consent is voluntary. You can withdraw it at any time, for example by email to ${f.email}.`,
        ],
      },
      { title: "Links to other websites", body: ["We link to websites of our partner companies and other providers. Data is transferred there only when you click a link. The respective operators are responsible for the processing on those websites."] },
      {
        title: "Recipients and transfers to other countries",
        body: [
          "Within our company, only those people who need your data for their work receive it. Service providers such as our hosting provider receive data only to the extent necessary. We pass data on to others only if you have consented or if there is a legal basis.",
          "We do not transfer personal data to countries outside the European Union and the European Economic Area through this website.",
        ],
      },
      { title: "Storage period", body: ["Unless a different period is stated above, we delete personal data as soon as it is no longer needed for its purpose. Statutory retention obligations, for example under commercial or tax law, remain unaffected."] },
      {
        title: "Your rights",
        body: [
          "You have the following rights towards us:",
          ["access to your data (Art. 15 GDPR)", "rectification of inaccurate data (Art. 16 GDPR)", "erasure (Art. 17 GDPR)", "restriction of processing (Art. 18 GDPR)", "data portability (Art. 20 GDPR)", "withdrawal of consent with effect for the future (Art. 7 (3) GDPR)"],
          { box: "**Right to object (Art. 21 GDPR):** Where we process your data on the basis of a legitimate interest (Art. 6 (1) (f) GDPR), you can object at any time on grounds relating to your particular situation. We will then no longer process your data unless we have compelling legitimate grounds or need the data for legal claims." },
          `Please write to us at ${f.email} or by post to the address given above.`,
        ],
      },
      {
        title: "Complaints to the supervisory authority",
        body: [
          "You can lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The authority responsible for us is:",
          { facts: [["Authority", f.authorities.dataProtection.name], ["Address", `${f.authorities.dataProtection.address}, Germany`], ["Phone", f.authorities.dataProtection.phone], ["Email", `[${f.authorities.dataProtection.email}](mailto:${f.authorities.dataProtection.email})`], ["Website", `[datenschutz.hessen.de](${f.authorities.dataProtection.url})`]] },
        ],
      },
      { title: "Obligation to provide data and automated decisions", body: ["You are not obliged to give us any data. Without the information marked as required, however, we cannot process your request or application. There is no automated decision-making, including profiling (Art. 22 GDPR)."] },
      { title: "Data protection in care", body: ["This policy applies to the website. If we care for you, you will receive separate information with the care contract on how we process your data."] },
      { title: "Changes", body: ["We update this policy when the website or the law changes. The version published here applies."] },
    ],
  }),
};
