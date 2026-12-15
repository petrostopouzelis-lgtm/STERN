/* What the site stores in the browser. Keep in step with lib/a11y.js,
   lib/admin-auth.js, app/admin/actions.js and hosting/admin (session, language). */

export const cookies = {
  de: (f) => ({
    metaTitle: "Cookie-Richtlinie",
    title: "Cookie-Richtlinie",
    lead: "Beim Besuch dieser Website setzen wir keine Cookies. Wir verwenden keine Analyse-, Werbe- oder Social-Media-Dienste.",
    sections: [
      { title: "Was sind Cookies und lokaler Speicher?", body: ["Cookies sind kleine Textdateien, die eine Website im Browser ablegt. Der lokale Speicher („Local Storage“) ist ein ähnlicher Bereich im Browser. Anders als Cookies wird sein Inhalt nicht automatisch an den Server übertragen."] },
      {
        title: "Was wir in Ihrem Browser speichern",
        body: [
          "Nur wenn Sie im Menü „Barrierefreiheit“ eine Einstellung ändern, merkt sich Ihr Browser diese Auswahl:",
          { facts: [["Name", "stern-a11y"], ["Art", "Lokaler Speicher, kein Cookie"], ["Inhalt", "Hoher Kontrast an oder aus, Animationen an oder aus, gewählte Textgröße"], ["Zweck", "Ihre Einstellungen gelten auch auf den weiteren Seiten und beim nächsten Besuch"], ["Speicherdauer", "Bis Sie die Daten in Ihrem Browser löschen"], ["Empfänger", "Keine. Die Angaben bleiben in Ihrem Browser und werden nicht an uns übertragen"]] },
        ],
      },
      { title: "Warum es kein Cookie-Banner gibt", body: ["Für das Speichern Ihrer Einstellungen ist keine Einwilligung nötig. Es ist unbedingt erforderlich, damit wir Ihnen die von Ihnen ausdrücklich gewünschte Darstellung bereitstellen können (§ 25 Abs. 2 Nr. 2 des Telekommunikation-Digitale-Dienste-Datenschutz-Gesetzes, TDDDG). Sollten wir später Dienste einsetzen, die eine Einwilligung erfordern, fragen wir Sie vorher."] },
      {
        title: "Interner Bereich für Beschäftigte",
        body: [
          "Im passwortgeschützten Verwaltungsbereich werden zwei technisch notwendige Cookies gesetzt. Besucherinnen und Besucher der Website betrifft das nicht.",
          { facts: [["stern_admin", "Hält die Anmeldung aufrecht, höchstens zehn Stunden"], ["stern_admin_lang", "Merkt sich die Sprache des Verwaltungsbereichs, ein Jahr"]] },
        ],
      },
      { title: "Speicher ansehen und löschen", body: ["Sie können gespeicherte Daten jederzeit in den Einstellungen Ihres Browsers ansehen und löschen, meist unter „Datenschutz“ oder „Websitedaten“. Danach zeigt die Website wieder die Standarddarstellung. Alle Inhalte bleiben nutzbar."] },
      { title: "Weitere Informationen", body: [`Wie wir sonst mit personenbezogenen Daten umgehen und welche Rechte Sie haben, lesen Sie in unserer [Datenschutzerklärung](${f.link("privacy")}). Fragen beantworten wir gern unter ${f.email}.`] },
    ],
  }),
  en: (f) => ({
    metaTitle: "Cookie Policy",
    title: "Cookie Policy",
    lead: "We do not set any cookies when you visit this website. We use no analytics, advertising or social media services.",
    sections: [
      { title: "What are cookies and local storage?", body: ["Cookies are small text files a website places in the browser. Local storage is a similar area in the browser. Unlike cookies, its content is not sent to the server automatically."] },
      {
        title: "What we store in your browser",
        body: [
          "Only if you change a setting in the “Accessibility” menu does your browser remember that choice:",
          { facts: [["Name", "stern-a11y"], ["Type", "Local storage, not a cookie"], ["Content", "High contrast on or off, animations on or off, chosen text size"], ["Purpose", "Your settings also apply on the other pages and on your next visit"], ["Storage period", "Until you delete the data in your browser"], ["Recipients", "None. The data stays in your browser and is not sent to us"]] },
        ],
      },
      { title: "Why there is no cookie banner", body: ["Storing your settings does not require consent. It is strictly necessary to provide the display you have expressly asked for (section 25 (2) no. 2 of the German Telecommunications Digital Services Data Protection Act, TDDDG). Should we later use services that require consent, we will ask you first."] },
      {
        title: "Internal area for staff",
        body: [
          "Two technically necessary cookies are set in the password-protected administration area. This does not affect visitors to the website.",
          { facts: [["stern_admin", "Keeps the user logged in, for ten hours at most"], ["stern_admin_lang", "Remembers the language of the administration area, for one year"]] },
        ],
      },
      { title: "Viewing and deleting stored data", body: ["You can view and delete stored data at any time in your browser’s settings, usually under “Privacy” or “Site data”. The website then returns to its standard display. All content remains usable."] },
      { title: "Further information", body: [`How we otherwise handle personal data and what rights you have is explained in our [Privacy Policy](${f.link("privacy")}). We are happy to answer questions at ${f.email}.`] },
    ],
  }),
};
