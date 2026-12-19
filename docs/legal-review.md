# Legal pages: what to check before launch

The privacy policy, cookie policy, legal notice and accessibility statement are **drafts**. They describe what
this website does today and were written from the texts of the laws in December 2026. They are not legal advice:
have them checked by a lawyer or the data protection officer.

- Missing facts are filled in once, in `config/legal.js` (contact details: `config/brands.js`). They then appear in German and English.
- The texts are in `content/legal/`.
- When a company's texts are approved, set `reviewed: true` for it in `config/legal.js` and the date in `updated`. The "Draft" notice goes away and search engines may list the pages.

## 1. Facts the companies have to supply

| | Frankfurt | Offenbach | Rodgau |
| --- | --- | --- | --- |
| Exact company name | Confirm: this site says "Ambulante **Alten- und Krankenpflege** Stern GmbH", medicare-group.de says "Ambulante **Kranken- und Altenpflege** Stern GmbH" | Confirm: Ambulante Kranken- und Altenpflege am Main GmbH | **Missing**, with the legal form. The current website says "Pflegedienst Rodgau" with one owner; a file name on medicare-group.de suggests a partnership (GbR) |
| Managing director or owner | Nina Gavrilenko, Renata Gavrylenko, Ievgenii Grebeniuk, Selim Arslan (client, December 2026) | **Missing** | Confirm: Renata Gavrylenko as owner |
| Register court and number | Frankfurt am Main, HRB 119938 (client, December 2026) | **Missing** | Only if registered |
| Address | Große Eschenheimer Straße 9, 60313 Frankfurt | Confirm: Mainstraße 143, 63065 Offenbach | Confirm: Kronberger Straße 11 (own website) or Obere Marktstraße 1–3 (medicare-group.de), 63110 Rodgau |
| Phone, fax, email | 069 920 380 70, -71, fax -72, kontakt@pflegedienst-stern.de (client, December 2026) | Confirm: 069 / 77 06 75 77, -78, info@medicare-offenbach.de | Confirm: 06106 / 259 21 67, -66, info@medicare-rodgau.de |
| Emergency number | 0176 845 34310 (client, December 2026) | **Missing**, Frankfurt's is shown | Confirm: Frankfurt's is shown, its own website says 0176 723 376 26 |

For each company as well:

- VAT ID or business identification number, if there is one (Frankfurt: DE476152714, supplied). The client also wants the tax number (Steuernummer) in the legal notice: it is not required there, and publishing it can be misused. Please confirm.
- The client asked for the section "Verantwortlich für den Inhalt" to be removed for Frankfurt. With a news section § 18 (2) MStV may require it. Please confirm.
- The person responsible for the news section (full name).
- The data protection officer. If there is none, have it checked whether one is required: companies that process health data on a large scale, or with 20 or more people working on data, usually need one.
- The local supervisory office (Hessisches Amt für Versorgung und Soziales) with its address (Frankfurt: supplied).
- Photographers and picture agencies of all photos: the image credits were removed from the legal notice at the client's request (December 2026). Check that no photo licence requires a credit.

## 2. Statements to confirm

- **Legal notice:** the company does not take part in consumer arbitration and is not obliged to.
- **Legal notice:** whether the job titles in nursing count as a regulated profession for which § 5 (1) no. 5 DDG requires further details (chamber, title, professional rules). The draft has none.
- **Legal notice:** approval by the care insurance funds (§ 72 SGB XI) and the supervisory authorities.
- **Privacy:** united-domains is the hosting company of all three sites, a data processing agreement has been concluded, and how many days the server logs are kept.
- **Privacy:** the websites run on `https://` only.
- **Privacy:** rejected applications are deleted after six months, and applications kept with consent after twelve. Someone has to do this.
- **Privacy:** clients receive separate data protection information with the care contract.
- **Privacy:** no service outside the EU receives data, including the email provider.
- **Accessibility:** whether the Accessibility Strengthening Act (BFSG) applies. Service companies with fewer than ten staff and no more than €2 million turnover or balance sheet total are exempt. Publishing the statement voluntarily is fine.
- **Accessibility:** the statement is a self-assessment. The known barriers come from the design and are listed in `README.md` ("Open design and content issues"); shorten the list when they are fixed.

## 3. When the website changes

- **Contact and application forms:** they send nothing yet. Once they are connected, complete the highlighted gap in the privacy policy (how the data is sent, where it is stored).
- **Statistics, maps, videos or social media from other providers:** these usually need consent first, so a cookie banner, plus new sections in the privacy and cookie policies.
- **New hosting company:** change `host` in `config/legal.js`.

## Sources

[DDG § 5](https://www.gesetze-im-internet.de/ddg/__5.html) ·
[TDDDG § 25](https://www.gesetze-im-internet.de/ttdsg/__25.html) ·
[VSBG § 36](https://www.gesetze-im-internet.de/vsbg/__36.html) ·
[BFSG](https://www.gesetze-im-internet.de/bfsg/) ·
[medicare-group.de](https://www.medicare-group.de/standorte) ·
[medicare-rodgau.de](https://www.medicare-rodgau.de/impressum) ·
[Hessian data protection authority](https://datenschutz.hessen.de/impressum) ·
[MLBF](https://mlbf-barrierefrei.de/Startseite/Impressum/)
