# Legal pages: what to check before launch

The privacy policy, cookie policy, legal notice, accessibility statement and the complaints section of the feedback page are **drafts**. They describe what
this website does today and were written from the texts of the laws in December 2026. They are not legal advice:
have them checked by a lawyer or the data protection officer.

- Facts are filled in once, in `config/legal.js` (contact details: `config/brands.js`). They then appear in German and English.
- The texts are in `content/legal/`.
- When a company's texts are approved, set `reviewed: true` for it in `config/legal.js` and the date in `updated`. The "Draft" notice goes away and search engines may list the pages.

## 1. Facts the companies have supplied, and what is still open

All in `config/legal.js` and `config/brands.js`, from the client's lists of 18 and 21 December 2026.

| | Frankfurt | Offenbach | Rodgau |
| --- | --- | --- | --- |
| Company | Ambulante Alten- und Krankenpflege Stern GmbH | Ambulante Kranken- und Altenpflege am Main GmbH | Pflegedienst Rodgau, sole proprietorship (Einzelunternehmen) |
| Managing directors / owner | Renata Gavrylenko, Ievgenii Grebeniuk, Selim Arslan; Prokura: Nina Gavrilenko | Ievgenii Grebeniuk; Prokura: Nina Gavrilenko | Owner: Renata Gavrylenko |
| Register | Amtsgericht Frankfurt am Main, HRB 119938 | Amtsgericht Offenbach am Main, HRB 46496 | Not registered |
| Tax number / IK | 014 228 33085 / 462 646 208 | 035 228 31847 / 462 644 796 | 044 820 30572 / 460 601 303 |
| VAT ID / business ID | Business ID DE476152714 | **In progress**: add `vatId` when issued | None |
| Address | Große Eschenheimer Straße 9, 60313 Frankfurt am Main | Mainstraße 143, 63065 Offenbach am Main | Kronberger Straße 11, 63110 Rodgau |
| Phone, fax, email | 069 920 380 70, -71, fax -72, kontakt@pflegedienst-stern.de | 069 770 675 77, fax -78, info@pflegedienst-am-main.de | 06106 259 21 67, fax -66, info@pflegedienst-rodgau.de |
| Emergency number | 0176 845 34310 | 0176 845 34310 (the same) | 0176 311 93750 |
| Contact form (when connected) | kontakt@pflegedienst-stern.de, read by Selim Arslan | kontakt@pflegedienst-am-main.de, read by Diana Kogan | kontakt@pflegedienst-rodgau.de, read by Renata Gavrylenko |
| Applications | bewerbung@pflegedienst-stern.de, Selim Arslan | bewerbung@pflegedienst-am-main.de, Diana Kogan | bewerbung@pflegedienst-rodgau.de, Renata Gavrylenko |
| Data protection officer | datenschutz@medicare-group.de, +49 176 56430499 | datenschutz@medicare-group.de, +49 176 56430499 | datenschutz@medicare-group.de, +49 152 26881405 |

All three: complaints to beschwerde@medicare-group.de, contact person Nina Gavrilenko. Supervisory office for all three: Hessisches Amt für Versorgung und Soziales Frankfurt am Main, Walter-Möller-Platz 1, 60439 Frankfurt am Main.

Still open:

- **Hosting:** server logs are shown as deleted after 90 days at the latest (united-domains privacy notice of 28 August 2025, section 11: "a few days up to a maximum of 60 to 90 days"). Still open: whether a data processing agreement with united-domains is in place.
- **Email providers:** Frankfurt uses Google Mail and Outlook, Offenbach Google Mail, GMX and Outlook, Rodgau Outlook. Google and Microsoft may process data outside the EU, so the sentence "no transfers outside the EU" in the privacy policy has to be checked once the forms send email, and each provider needs a data processing agreement (a free personal account usually has none).
- **Data protection officer:** no name was given. Art. 13 GDPR only requires contact details; add `name` if the client wants it shown.
- **"Verantwortlich für den Inhalt":** left out for all three, as the client asked for Frankfurt. With a news section § 18 (2) MStV may require it. Please confirm.
- **Facebook and Instagram:** planned (client, 21 December 2026). Links only need nothing; embedded feeds or buttons that load content from Meta need consent and new sections in the privacy and cookie policies.
- **Google Analytics:** see section 3.
- **Client data protection information** (with the care contract): the client asked for a draft.

## 2. Statements to confirm

- **Legal notice:** the company does not take part in consumer arbitration and is not obliged to.
- **Legal notice:** whether the job titles in nursing count as a regulated profession for which § 5 (1) no. 5 DDG requires further details (chamber, title, professional rules). The draft shows none. If the lawyer says yes, fill in `profession` in `config/legal.js` and a section "Berufsrechtliche Angaben" appears (title, country, chamber if any, link to the Pflegeberufegesetz). As far as we know Hesse has no nursing chamber, so `chamber` would stay empty: please confirm.
- **Legal notice:** whether the service information regulation (DL-InfoV) requires details of a professional liability insurance (insurer and area covered), for example because the care contracts with the insurance funds require one. The draft has none.
- **Legal notice:** approval by the care insurance funds (§ 72 SGB XI) and the supervisory authorities.
- **Privacy:** united-domains is the hosting company of all three sites, a data processing agreement has been concluded, and how many days the server logs are kept.
- **Privacy:** the websites run on `https://` only.
- **Privacy:** rejected applications are deleted after six months, and applications kept with consent after twelve. Someone has to do this.
- **Privacy:** clients receive separate data protection information with the care contract.
- **Privacy:** no service outside the EU receives data, including the email provider.
- **Accessibility:** whether the Accessibility Strengthening Act (BFSG) applies. It covers "services in electronic commerce" (§ 1 (3) no. 5), which § 2 no. 26 defines as services provided through a website with a view to concluding a consumer contract. Care contracts are not concluded on this site, so it may well be out of scope; a lawyer should decide. Service companies with fewer than ten staff and no more than €2 million turnover or balance sheet total are exempt anyway. Publishing the statement voluntarily is fine.
- **Accessibility:** the statement is a self-assessment. The known barriers come from the design and are listed in `README.md` ("Open design and content issues"); shorten the list when they are fixed.

- **Complaints (feedback page, section "Beschwerden zur Pflege", added December 2026):** the client confirms that complaints go to the carer or the nursing manager ("Pflegedienstleitung"), that every complainant gets an answer, and that a complaint has no disadvantages for the person's care. Adjust the text if the client's complaint procedure (quality manual) says something different, for example a deadline for the answer. Contact person and address for all three companies (client, 21 December 2026): Nina Gavrilenko, beschwerde@medicare-group.de (`complaints` in `config/brands.js`).
- **Complaints:** the free number of the Independent Patient Advice Service (UPD), 0800 011 77 22, was taken from the Federal Ministry of Health's citizens' line page (February 2026). Check it on [patientenberatung.de](https://patientenberatung.de) before launch (`patientAdvice` in `config/legal.js`).

## 3. When the website changes

- **Contact and application forms:** they send nothing yet. Once they are connected, complete the highlighted gap in the privacy policy (how the data is sent, where it is stored).
- **Analytics (planned, December 2026):** the client will add a statistics tool. Until then the privacy policy, the cookie policy and the "no cookies" summary are correct. Once the tool is chosen, update all three: name the provider, what it collects, the legal basis and how long it keeps data; add a consent banner unless the tool works without cookies and without storing anything on the device (§ 25 TDDDG); and check whether data leaves the EU. A cookieless tool hosted in the EU keeps this simplest.
- **Statistics, maps, videos or social media from other providers:** these usually need consent first, so a cookie banner, plus new sections in the privacy and cookie policies.
- **New hosting company:** change `host` in `config/legal.js`.

## Sources

[DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html) ·
[BFSG § 1](https://www.gesetze-im-internet.de/bfsg/__1.html), [§ 2](https://www.gesetze-im-internet.de/bfsg/__2.html) ·
[DL-InfoV § 2](https://www.gesetze-im-internet.de/dlinfov/__2.html) ·
[BMG citizens' line, patient rights](https://www.bundesgesundheitsministerium.de/service/buergertelefon/patientenrechte-und-behandlungsfehler.html) ·
[TDDDG § 25](https://www.gesetze-im-internet.de/ttdsg/__25.html) ·
[VSBG § 36](https://www.gesetze-im-internet.de/vsbg/__36.html) ·
[BFSG](https://www.gesetze-im-internet.de/bfsg/) ·
[medicare-group.de](https://www.medicare-group.de/standorte) ·
[medicare-rodgau.de](https://www.medicare-rodgau.de/impressum) ·
[Hessian data protection authority](https://datenschutz.hessen.de/impressum) ·
[MLBF](https://mlbf-barrierefrei.de/Startseite/Impressum/)
