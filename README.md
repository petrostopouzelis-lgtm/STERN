# STERN website

Website for **Ambulante Alten- und Krankenpflege Stern GmbH** (Frankfurt), built from the Figma file
[2025-STERN-website-redesign-PT](https://www.figma.com/design/RTTzAvpT9hgzyJgwNUFo2C/2025-STERN-website-redesign-PT).

This repo is the handover build: design system and pages, ready for implementation and hosting.

- Next.js 16 (App Router), plain JavaScript, plain CSS (CSS Modules + custom properties). No TypeScript, no Tailwind.
- No CMS. UI text lives in `dictionaries/`, page text in `content/` (one file per page, `de` and `en`). News posts, jobs and the care service posts are managed in a small `/admin` (see below).
- German is the main language at `/`, English at `/en`.
- One codebase for three domains (Frankfurt, Offenbach, Rodgau). The domain picks the company: logo, colours, gradient, company name and contact details change; layout and text are shared.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

**Hosting without Node.js** (PHP + MySQL webspace, e.g. United Domains): `npm run build:static -- <frankfurt|offenbach|rodgau>`
builds one company's site as plain files with a PHP admin. Setup: [docs/php-hosting.md](docs/php-hosting.md). Files ending in
`.node.js` are only in the Node build, those ending in `.static.js` only in the static one.

Fonts (DM Sans, DM Serif Text) come from `next/font/google`: they are downloaded at build time and served
from the site itself, so visitors' browsers never contact Google (GDPR). The build needs internet access.

**Component overview:** <http://localhost:3000/design-system> (German chrome) and `/en/design-system`. It shows every token
and component with its Figma name. It is `noindex` and can be removed before launch.

## Folder structure

```
app/[site]/[lang]/            all pages; [lang] is "de" or "en"
  layout.js            <html>, fonts, top bar, header, footer
  page.js              home page (+ page.module.css)
  design-system/       component overview for design review
  services/[slug]/     care service posts (/leistungen/<slug>), one per service card (switched off for now, /admin/care)
app/admin/             /admin: login, overview, lists, add / edit / hide / delete news posts, jobs and internships, edit care posts
  (panel)/             pages behind the login (sidebar layout)
  _components/         admin UI (form, live preview, tables)
  _lib/                admin UI text (DE/EN dictionary), language cookie
app/media/[file]/      serves images uploaded in /admin (/media/<file>)
app/sitemap.xml/       /sitemap.xml (both languages)
app/robots.txt/        /robots.txt
components/            one folder per component: Component.js + Component.module.css
config/brands.js       per-domain brand: company name, contact details, colours, logos, site address, hostnames
content/               page text, one file per page (home.js …), German and English
content/care-posts.js  the fixed care service posts (slugs, seed text and photos)
dictionaries/          UI text (de.js, en.js): menu, footer, labels
lib/routes.js          every page's English and German URL
lib/i18n.js            locales
lib/a11y.js            accessibility settings (storage key + boot script)
lib/seo.js             site address, page metadata (canonical, hreflang, previews)
lib/structured-data.js schema.org data (business, articles, jobs, breadcrumbs)
lib/store.js           news posts, jobs, internships, care posts (JSON files in data/, cached, seeded from content/)
lib/admin-auth.js      /admin login (signed cookie)
lib/slug.js            post addresses from titles (shared by the admin form and the server)
lib/rich-text.js       post text format (headings, lists, highlights) shared by the admin editor and the site
proxy.node.js          German URL rewriting (Next 16 "Proxy" = former Middleware)
styles/tokens.css      design tokens (colours, type, spacing, radius, shadows, motion)
styles/base.css        reset, base typography, .container, utilities
public/brand/          logos (Frankfurt, Offenbach, Rodgau)
public/icons/          SVG icons exported from Figma; Frankfurt's favicons, and offenbach/ and rodgau/ with theirs
public/images/         photos, one folder per page
data/                  created at run time, not in git: news.json, jobs.json, internships.json, care.json, uploads/
```

## Languages and URLs

All pages live in `app/[site]/[lang]/<english-slug>/`. German URLs are rewritten internally:

| Visitor URL         | Served from                 |
| ------------------- | --------------------------- |
| `/`                 | `app/[site]/[lang]/page.js` (de)   |
| `/ueber-uns`        | `app/[site]/[lang]/about-us` (de)  |
| `/en/about-us`      | `app/[site]/[lang]/about-us` (en)  |
| `/de/...`           | 308 redirect to the German URL |

To add a page: add it to `lib/routes.js` with its English folder name and German slug, then create
`app/[site]/[lang]/<english-slug>/page.js`. Always link with `href("key", lang)` from `lib/routes.js`, never a hard-coded path,
so both languages stay correct. The language switcher (`components/TopBar/LanguageSwitcher.js`) uses the same table.

## Brands and domains

`config/brands.js` holds the three companies (`frankfurt`, `offenbach`, `rodgau`): company name, town, contact
details, quality report, colours (from the Figma colour styles `color/primary <company>/full | light | gradient`),
a darker primary for high contrast mode, and the logo files.

- **Routing:** `proxy.node.js` reads the hostname, looks it up in `domains` (`brandIdForHost`) and rewrites the request to
  `/<brand>/<lang>/…`. The pages live under `app/[site]/[lang]` and are prerendered once per brand and language.
  The address bar never shows the brand.
- **Reading the brand:** server code calls `getBrand()` (`lib/brand.js`, built on `next/root-params`); client
  components call `useBrand()` (`components/BrandProvider`). `<Logo />` picks the current brand's file, or another
  brand's with `brand={…}` (the partner logos in the dividers).
- **Colours:** the layout writes the brand onto `<html>` as `--brand-primary`, `--brand-primary-light`,
  `--brand-gradient-start`, `--brand-gradient-end`, `--brand-primary-text` and `--brand-primary-contrast`; `styles/tokens.css`
  maps them onto the tokens. Text in the brand colour uses `--color-primary-text`: the same as `--color-primary`, except
  on Offenbach and Rodgau, where it is the darker `color/primary offenbach/text` (#007080, 5.3:1 on the page
  background; the turquoise #00B1CC is 2.4:1) and `color/primary rodgau/text` (#0B6FA0, 5.1:1; the blue #169ED8 is
  2.9:1). Fills, buttons and gradients keep the brand colours. The accents (red, blue, pale pink) and backgrounds are shared. Icons are CSS masks, so they follow the
  brand colour.
- **Company name in page text:** texts in `content/*.js` write `{company}` where Figma has "STERN"; `brandText()` in
  `config/brands.js` fills it with `nameInText` ("STERN" on Frankfurt, the company name on the other two), and
  `{town}`, `{partner1}`, `{partner2}` with the towns (the Contact page's Locations card). Job posts take the company
  and address in the contact box from the current site. News posts and care service texts come from the admin and
  are shared by all three sites, so their "Stern" stays as written.
- **Trying it locally:** <http://localhost:3000> is Frankfurt, <http://offenbach.localhost:3000> and
  <http://rodgau.localhost:3000> the other two (`*.localhost` works in every browser without setup).
- **Going live:** add the real hostnames (with and without `www`) to `domains` and set `NEXT_PUBLIC_SITE_URL`,
  `NEXT_PUBLIC_SITE_URL_OFFENBACH` and `NEXT_PUBLIC_SITE_URL_RODGAU` (see `.env.example`). The links between the
  sites ("Ich suche Pflege in …", the map areas, the Locations cards) go to the other company's home page in the
  same language; until the addresses are set, to `http://<company>.localhost:3000`. When the local site runs on
  another port (the production build on 3100), `components/LocalSiteLinks` moves those links to that port.
- **Placeholders (TODO in `brands.js`):** Offenbach's and Rodgau's contact details come from the companies' current
  websites and need confirming (Offenbach's emergency number is still Frankfurt's); the Rodgau company name is a placeholder; Frankfurt's logos are raster files from Figma; Offenbach and Rodgau have
  vector (SVG) logos from the Figma design system, full and monogram, in brand colour and white. News, jobs and care services are shared by all three sites, with one admin. The sitemap, `robots.txt` and
  admin previews use Frankfurt's address.

## Admin (news, jobs, internships, care services)

**<http://localhost:3000/admin>** (on the live site: `/admin`). An overview with the newest posts, jobs and internships, a list page each for news and jobs (search, and tabs for all / own / mockups), and a form for adding and editing. The care services can only be edited (see **Care services** below). The care rights pages are not in the admin at all (see **Care rights pages**).

- **Language:** the admin itself is in German or English (switch at the bottom of the sidebar or on the login page; remembered in a cookie). Posts are always written in both languages.
- **Login:** username `123`, password `123` for now. **Change it before launch** with the environment variables `ADMIN_USERNAME` and `ADMIN_PASSWORD` (see `.env.example`); the admin shows a warning in the sidebar while the default is in use. Optional `ADMIN_SESSION_SECRET` signs the login cookie (by default it is derived from the login, so changing the password logs everyone out). A login lasts 8 hours. `/admin` is `noindex` and blocked in `robots.txt`.
- **Jobs and internships:** two lists in the admin, one list on the Careers page: jobs first, then internships, each card with a tag ("Job", "Ausbildung" / "Internship"; `components/Tag`, not in Figma). Both use the address `/karriere/<slug>`, so an address can be used once among both. The client's three jobs and two internships are in `content/job-listings.js` (English: our translation).
- **Figma mockups:** items marked as mockups show as amber rows with a "Mockup" label, counted at the top of the overview. Delete them one by one before the site goes live. (The overview's "Launch check" panel, with its "delete all mockups" button, was removed in December 2026.) The six Figma news posts are no longer added at all (see **News** below), so a new site starts without any.
- **Adding:** image (JPG, PNG, WebP or AVIF, max 8 MB, landscape), date (older dates are fine, the lists are sorted by date), author, and per language title, summary (card and search engines) and text. The URL is made from the English title unless you type one. News: optional intro under the title (otherwise the summary), text with an empty line between paragraphs. Jobs: text that starts with the headings "Ihr Profil" / "Ihre Aufgaben" (points as bullets under them, drawn as on the Figma job post) and a contact person (name, phone, email; company and address come from the brand). German and English title and summary are required. The form checks the fields before sending, shows how many are missing per language, keeps everything you typed if something is wrong, and warns before leaving with unsaved changes. A live preview shows the post's card as it will look on the site and its Google result, in the language being edited. The contact box heading on job posts is "Ihre Ansprechpartnerin" (feminine, from Figma): change it in `content/careers.js` if the contact is a man.
- **Publishing:** saving or deleting updates the lists, the "Other Posts" boxes, the post pages and the sitemap straight away, no new build needed. One known gap: a deleted post that was already there at build time (e.g. a mockup) can still open once more at its own address; the next visit shows the 404 page. Nothing links to it anymore.
- **Storage:** `data/news.json`, `data/jobs.json`, `data/internships.json`, `data/care.json`, `data/settings.json` (switches, start values in `config/settings.js`) and `data/uploads/` (set `DATA_DIR` to keep them elsewhere). They are filled from `content/news.js`, `content/job-listings.js` and `content/care-posts.js` until the first change in the admin. This needs a host with a normal, lasting disk (a VPS or a Node server, e.g. with a mounted volume) and **one** server instance; the folder must survive deploys and should be backed up. Serverless hosting (e.g. Vercel) does not keep files, so there the store would have to move to a database and the images to file storage (only `lib/store.js` and `app/media` change).
- **Editing:** click a title (or the pencil) in a list. Same form as for adding, filled in; the address stays the same, so links keep working, and the image stays unless you choose a new one. Saving a Figma mockup makes it your own post (it is no longer marked or deleted with the mockups).
- **Text formatting:** the post text (news, care services, jobs and internships) has a small editor: select text and press **Heading** (a green subheading, the rights pages' topic title style), **Bullets** (a list with the site's round gradient bullet) or **Highlight** (green, semibold: pc/content/highlighted; also Ctrl/Cmd+B). Press again to undo. Pasted text loses its formatting. Stored as plain text in `data/*.json` (`## heading`, `- item`, `==highlight==`, blocks separated by a blank line; `lib/rich-text.js`) and drawn by `components/RichText`.
- **Hiding:** the eye button in a list hides a news post, job or internship from the website (lists, "Other Posts" boxes, sitemap; its page shows the 404 page) without deleting it. It stays in the admin, greyed out and marked "Hidden", and the same button shows it again. Hidden posts can still be edited.
- **Care rights pages:** the two care rights pages (with their accordions) are custom built and not in the admin: their text lives in `content/rights.js` and is changed by the developers. (The admin's read-only "Custom pages" list, `/admin/pages`, was removed in December 2026; the pages themselves stay on the site.)
- **Service pages on and off:** the switch at the top of `/admin/care` (Node and PHP admin) turns the services' own pages on and off, all together. **Off to start with** (client, December 2026; `config/settings.js`): the Services page cards have no button, the home page tiles are no links, the "Other Posts" box, the site map and `/sitemap.xml` leave them out, and their addresses show the 404 page. Nothing is deleted: switched on, everything is back, with the texts edited in the meantime.
- **Care services:** `/admin/care` lists the seven services of the Services page (Behandlungspflege, Grundpflege, Häusliche Betreuung, Hauswirtschaftshilfe, Verhinderungspflege, Wohnraumanpassung, Zusätzliche Leistungen). The set is fixed, in the Node and the PHP admin (`CARE_POSTS` in `content/care-posts.js`): no adding, no deleting, the address stays (`/leistungen/<slug>`, `/en/services/<slug>`). Each one opens a form with the current image (replace it, or keep it) and per language title, summary, intro and text. The summary is the card text on the Services page; the title is used on the card, the home page tile and in the "Other Posts" box. Until a service has been saved once it shows the card text and a placeholder photo and is marked "Placeholder" (amber) in the list. A replaced uploaded image is deleted.
- Uploads are served from `/media/<file>` (files added to `public/` after the build are not served by Next.js).

## SEO

- **Domain:** set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the live address before launch, e.g. in the hosting settings. Canonical links, hreflang, the sitemap, `robots.txt`, link previews and the structured data use it. Until it is set they point to `http://localhost:3000`.
- **Per page** (`pageMetadata()` in `lib/seo.js`): title (`<page> | STERN`; `| Offenbach` and `| Rodgau` on the other two sites, `shortName` in `config/brands.js`), meta description, canonical URL, German / English versions (`hreflang`, German as `x-default`), Open Graph and Twitter preview with the page's own photo. Descriptions are taken from each page's intro text in Figma (whole sentences up to about 160 characters). Better, hand-written descriptions can replace them: pass `description` in the page's `generateMetadata`.
- **`/sitemap.xml`** (`app/sitemap.xml/`, `lib/sitemap.js`): all built pages, news posts and jobs in both languages, each with its other language version. The team page (no design yet) is left out, and the legal pages until they are marked as reviewed in `config/legal.js`.
- **Favicons and app icons:** each company has its own set (`iconFolder` in `config/brands.js`), made from its monogram: `favicon.ico`, PNGs for browser tabs, iPhone and Android, and `site.webmanifest`. `/favicon.ico` is the company's own: `proxy.node.js` picks it in the Node build, `scripts/build-static.mjs` copies it to the root for PHP hosting.
- **`/robots.txt`** (`app/robots.txt/`, `lib/sitemap.js`): everything may be crawled except `/design-system` and `/admin`, which are also marked `noindex`.
- **Structured data** (JSON-LD, `lib/structured-data.js`): the care service as a `MedicalBusiness` (name, address, phone, fax, email, logo) on the home and contact pages; `NewsArticle` and breadcrumbs on news posts; `Article` on the two care rights posts; `JobPosting` and breadcrumbs on job posts. Only facts shown on the site are used. Before launch: the email (see open issues) and the "John Doe" author placeholder are in this data too; job posts have no closing date (`validThrough`) or employment type, add them to `content/careers.js` and `jobPostingLd` when known. Check with Google's Rich Results Test once the site is live.
- **One address per page:** a German URL typed with the English slug (`/about-us`) is redirected (308) to the German one (`/ueber-uns`); `/de/...` already redirects to the URL without `/de`.
- Already in place from the build: `lang` on `<html>` per language, one `<h1>` per page, `alt` on every image (empty for decorative photos), fonts served from this site, images through `next/image` (sizes, lazy loading).
- Not done (needs input): a Google Search Console / Bing account, opening hours for the business data, a dedicated 1200 × 630 preview image (the page photos are used now).

## Design tokens

All in `styles/tokens.css`, named after the Figma variables. Sizes are in `rem` (16px base), so browser zoom and the
browser's own font-size setting scale everything. The text-size slider in the accessibility menu only scales text:
the `--type-*-size` tokens are multiplied by `--text-scale` (headings by half as much), and spacing stays put.
In components, always use the `--type-*-size` tokens for font sizes.

| Group      | Tokens |
| ---------- | ------ |
| Colour     | `--color-primary` #2F6A57, `--color-primary-light` #97F4D6, `--gradient-brand` (#2F6A57 → #5CD0AB, 45°), `--color-background` #F6F6EE, `--color-light-gray`, accents pale #EB9D9D / blue #102542 / red #F02D3A |
| Type       | `.title-main` 48, `.title-secondary` 36 (DM Serif Text); `.header-main` 28, `.header-secondary` 24, `.content-main` 20, `.content-secondary` 18 (DM Sans). Below 1200px the mobile sizes apply (the Figma tablet frames use the mobile type styles too). A few components keep the PC 20px style at every width, as in Figma: service tiles, the hero button and the top-bar menus (`--type-pc-*` tokens). |
| Spacing    | `--space-xs` 8, `-s` 16, `-m` 24, `-l` 40, `-xl` 56, `-2xl` 64, `-3xl` 80 |
| Layout     | `--page-margin` 64 / 40 tablet / 24 mobile, `--container-max` 1440 |
| Shape      | `--radius-standard` 8, `--radius-card-large` 24, `--radius-pill`, `--border-width-card` 3 |
| Breakpoints | mobile < 768 (Figma 393px frames), tablet 768–1199 (Figma 834px frames), desktop ≥ 1200 (Figma 1280px frames). Each breakpoint follows its Figma frame; widths between frames scale between them. The header switches to the burger menu below 1100. |

## Components

| Component | Figma name | Notes |
| --------- | ---------- | ----- |
| `TopBar` | top bar | accessibility menu, language switcher, emergency button (`tel:` link) |
| `AccessibilityMenu` | Accssibility Dropdown | high contrast, animations on/off, text size 100–115% (text only, layout unchanged); saved in `localStorage`, applied before first paint |
| `Header` | PC Header / Tablet Header / mobile Header | desktop menu + search; burger panel below 1100px (logo centred on tablets, left on phones). Sticky; the top bar sits underneath it and any scroll up uncovers the bar again |
| `Footer` | footer | |
| `Button` | pc primary/secondary button | variants `primary`, `light`, `outline-light`, `emergency`; renders a link or a button |
| `Icon` | icons | CSS mask, so the colour follows the brand |
| `Logo` | STERN logo | `full` / `monogram`, `primary` / `white`; `alt=""` when decorative |
| `Divider` | divider | gradient or `solid` (brand colour), plain or with logos in the middle |
| `EmptyState` | empty states | panel with a gradient icon, heading, text and an optional button (no news, no jobs; not in Figma) |
| `ServiceTile` | Treatment Care etc. | |
| `CtaCard` | Consultation / News / Services | tones `primary`, `pale`, `blue` |
| `PostCard` | blog post card | vertical / horizontal (horizontal turns vertical on phones, as in Figma) / split (vertical, horizontal on tablets: Careers); `id` names the button for screen readers; `dateTime` for `<time>` |
| `PostSidebar` | Frame 129 ("Other Posts") | link groups in a box that opens and closes (`<details>`; `open` sets the start state: open on news posts, closed on job posts); `collapsible={false}` for the plain "Our Job Openings" box. The shared link groups come from `getSidebarGroups` in `content/sidebar.js` |
| `Accordion` | Frame 131 / Read More | native `<details>`, large and small |
| `RightsPost` | care rights posts | header, "Navigate To" box (tablet and mobile), topics with "Read More" boxes, "Other Posts", light banner; text in `content/rights.js` |
| `ContactInfo` | contact info | `breakLabel` puts "Email:" etc. on its own line below 1200px (Contact page) |
| `ContactForm` | Contact form (Frame 11) | labels on the left (column at least 136px, wider for long German labels), on top on phones; no backend yet |
| `FormField`, `FileUpload` | text box, upload | label on top or left; the upload box shows the chosen file names |
| `ApplicationForm` | Careers form (Frame 11) | two fields per row, one on phones; no backend yet |
| `Panel` | framed boxes | gradient border; padding measured like Figma's centred stroke |
| `Hero` | Frame 5 (home) / Frame 87 (Services) | photo header with progressive blur; variant `home` (darkened, 749px) or `page` (556 / 703 / 426px) |
| `ConsultationBanner` | Frame 67 ("Let's talk through your options") | photo, title, text, white button; tone `dark` (blurred dark overlay, Mission) or `light` (photo fading into the page colour, About, Services). Pages whose frames differ set `--banner-height`, `--banner-photo-height`, `--banner-text-weight`, `--banner-button-padding` |
| `CareGuide` | Care for myself / a loved one pages | the whole page layout shared by both care pages (same Figma frames, different text and photos) |
| `ServiceCard` | Services cards (Frame 68 …) | faded icon, title, text, button; icon left or right; icon on top on phones |
| `CareRightsCard` | "I am a Care Taker / Receiver" | tones `pale`, `blue`; layout from the client's reference, not Figma; icons `hand-heart` and `heart-pulse` are Figma's "caretaker" and "care receiver" |
| `LanguagesBox` | languages box | the spoken languages, each marked with its own `lang`; home and About |
| `ProgressiveBlur` | progressive layer blur | stacked `backdrop-filter` layers with mask gradients, to copy Figma's progressive blur (Figma radius ÷ 2 = CSS blur) |
| `BulletList` | pointer | |
| `Toggle`, `Slider` | toggle, slider | used in the accessibility menu |

## Decisions taken in the build (please review)

- **German URLs** (`/ueber-uns`, `/leistungen`, `/pflege-fuer-mich` …) are a proposal; Figma has none. Change them in `lib/routes.js`.
- **Text not in Figma** is marked `// not in Figma` in `dictionaries/*.js`: screen-reader labels (skip link, menu open/close, logo link) and the German accessibility-menu labels. German copy needs a review.
- **Button text is not capitalised.** Figma uses `text-transform: capitalize`, which would turn German sentences into Wrong Capitalisation. Text is shown as written.
- **Emergency contact** is a `tel:` link to the emergency number in `config/brands.js` (Figma doesn't define the action).
- **Search** opens the search field as in Figma, but there is no search backend or results page yet.
- **High contrast** (no Figma design): replaces gradients with solid brand colour and darkens the light accents. See `:root[data-contrast="high"]` in `tokens.css`.
- **Animations off** sets all motion durations to 0. The OS "reduce motion" setting does the same.
- **Spacing**: Figma's `spacing/l` and `spacing/xl` are both 40, but the pages use 56 between sections, so `--space-xl` is 56.
- **Home page**
  - The "Ich suche Pflege in …" buttons and map areas link to the other two companies' home pages (`siteUrl` in `config/brands.js`; the `*.localhost` sites until the addresses are set). This company's own map area links to Locations. Each site shows the other two, so Offenbach and Rodgau get a Frankfurt button ("Ich suche Pflege in Frankfurt", not in Figma).
  - Map (`components/LocationsMap`): three grey areas with their names. On hover or keyboard focus an area animates to its town colour, grows about 16% and shows its logo instead of the name, as the Figma prototype does (Smart Animate, ease in and out, 400ms). The outlines are inline SVG (`shapes.js`) so the colour can animate, and only the painted shape reacts to the mouse. Town colours are fixed tokens (`--color-town-*`), not brand colours. Below 1200px (and on touch screens) the coloured version is always shown, as on the Figma tablet and mobile frames. "Animations off" and the OS reduce-motion setting skip the animation.
  - Service tiles: seven since "Home adaptation" was added. Desktop follows the German PC frame (four tiles, then three wider ones) in both languages, the English PC frame still has six. Phones follow the mobile frame (two per row, the last one full width). The tablet frame still has six: the seventh is full width below them, as on phones.
  - Service tiles: Figma breaks long German words mid-word ("Hauswirtscha-ftshilfe"). The labels in `content/home.js` carry soft hyphens (`\u00AD`) at syllable breaks; the browser uses the last one that fits and shows a hyphen only there.
  - Tablet call-to-action buttons: Figma pads them 24px, but browsers render "Book Consultation" about 5px wider than Figma does, so it would wrap at 834px. They use 16px padding to stay on one line.
  - Photos have empty `alt` (decorative). Add real descriptions if the photos carry meaning.
- **Mission page**
  - The list "We offer you support for a self-determined life in old age" is a fixed-height box that scrolls, as in Figma (vertical overflow on "Frame 117": 327px desktop, 312px tablet, 342px mobile). It can be focused and scrolled with the keyboard and has the section title as its name. No scrollbar: the top and bottom edges fade out while there is more to scroll that way, the mouse wheel glides (eased), and at either end the wheel scrolls the page on (`components/ScrollArea`, also used on the Services page). Reduced motion (OS or the accessibility menu) turns the easing off. A scroll box inside a scrolling page is easy to miss and awkward on touch screens; showing the whole list is recommended.
  - Figma has some item titles in that list on one line wider than the screen (tablet and mobile). They wrap instead.
  - Section headings: Figma capitalises them (`text-transform`); shown as written, like the buttons.
  - Figma mobile: the overview items are in a different order (General care, Care advice, Home care, Mobile nursing). Done with CSS `order`; screen readers keep the desktop order.
  - Figma tablet/mobile: the overview item titles and the banner text are Regular, not SemiBold, and the item "Continuous training…" text is 16px instead of 18px. Built as designed; these look like slips.
  - Figma mobile banner: the title and text run almost edge to edge (the title box is wider than the frame), so the banner uses 12px side padding on phones. The title wraps to two lines at 375px.
  - Photos have empty `alt` (decorative).
- **About page**
  - "View quality report (PDF)": there is no PDF yet, so the button links to Contact. Set `documents.qualityReport` in `config/brands.js` when the file exists.
  - "Meet our team" links to `/team` (`lib/routes.js`), which has no design yet and returns 404.
  - The intro photo uses Figma's progressive blur (sharp on the far side, blurred towards the text).
  - Figma gives some text boxes fixed widths that make the text wrap early: "Our mission & promise" (tablet: 580px right padding; mobile: 187px box), the promise list items, and the "Where we care" text on tablets (290px wide). Here the text uses the available width, so these sections are a little shorter than in Figma (tablet and mobile).
  - Figma mobile frame has a second, hidden-looking copy of "Our values" above the real heading. Left out.
  - Figma mobile: the "What to expect" step titles are 18px in one place and 16px in others; 16px is used throughout.
  - The red dashed border around the team photo is left out (see below).
  - Photos have empty `alt` (decorative).
- **Services page**
  - The header photo (also on a job card) is the whole photo from Figma darkened as in Figma (for the white text). Figma's own export of it holds only the desktop crop, stretched to the full size: don't use that one.
  - The services are in a fixed-height box that scrolls, as in Figma ("Frame 155": 470px desktop, 538px in German, 502px tablet, 401px mobile; only the first one or two cards show). Same concern as on the Mission page: showing all of them is recommended.
  - Home adaptation (Wohnraumanpassung): Figma writes "Home adaptation" with a small "a", unlike the other services; kept. Its German text has a comma where Figma has a dash. Its page has no design yet: it uses the same layout as the other services, with the card text, a photo from the care rights section and a short "more to follow" text as a placeholder.
  - "Read More" on each service opens its care post (`/leistungen/<slug>`, edited in `/admin/care`). Figma has no design for these pages, so they use the news post layout (photo, title, intro, text, "Other Posts" box, two more services, the services banner) without author and date. Screen readers hear the service name with each button. The home page service tiles link to the same posts. All of this only while the service pages are switched on (`/admin/care`; off for now).
  - "Discover your care rights" links to `/care-taker-rights` and `/care-receiver-rights` (German `/rechte-pflegepersonen`, `/rechte-pflegebeduerftige`), the Figma "care taker post" / "care receiver post" pages.
  - Figma tablet frame: the "I am a Care Receiver" card has no button and a tiny icon (looks collapsed by accident). Built like the "Care Taker" card beside it, so that section is 64px taller than the frame.
  - Figma tablet and mobile: only the first two service cards use the mobile type sizes (20px titles, 18px text); the others (hidden in the scroll box) still have desktop sizes. The mobile sizes are used for all.
  - The closing banner is taller here than on About (466px tablet, 553px mobile) and its text is Bold; built per frame.
  - Photos have empty `alt` (decorative).
- **Care for myself** (and Care for a loved one, same layout in `components/CareGuide`)
  - The accordions are two independent columns, as in Figma: opening one doesn't move the other column. On phones the right column follows the left one.
  - Figma's open accordion variants for "Keeping the household steady" and "Memory, orientation, and companionship" carry the title "Nursing care at home, seamless and professional" (copy-paste slip). The closed titles are used.
  - The two photo panels: Figma capitalises every word of the panel text (`text-transform`) and uses a tighter line height on desktop. Shown as written; the line height (1.3) is kept.
  - "Explore Care Services" links to the Services page; "Read More" (care rights) links to the care receiver rights page (care taker rights on the loved-one page).
  - Figma mobile frame: "Privacy, respect, and cultural fit" is left-aligned while the text under it is centred. Built as designed.
  - German intro: "das Heft des Handlens" fixed to "Handelns".
  - Care for a loved one: Figma uses the "Care for myself" accordion texts word for word (they address the person receiving care, not the family). Reused as they are; they may need rewriting for families.
  - Care for a loved one (German): the intro paragraph is in the Figma text box twice; shown once. English intro: missing full stop at the end added.
  - Photos have empty `alt` (decorative).
- **Locations**
  - Map: the same `LocationsMap` as the home page, drawn 595px wide on desktop and tablet (536px on home), as in Figma. The Figma tablet map instance is broken (8px wide); built from how Figma renders it (full map, centred under the text).
  - Partner cards, buttons and map areas show the other two companies and link to their home pages (`siteUrl` in `config/brands.js`; the `*.localhost` sites until the addresses are set). The current company's map area links to Contact. On Offenbach and Rodgau a Frankfurt card appears ("Ich bin in Frankfurt", not in Figma, `content/locations.js`).
  - Card titles use the partner colours, not the map colours: Frankfurt `--color-partner-frankfurt` #2F6A57, and the darker text shades for Offenbach (`--color-partner-offenbach` #007080) and Rodgau (`--color-partner-rodgau` #0B6FA0), as the brand turquoise and blue are too light for text.
  - "i am in Rodgau" written as "I am in Rodgau" (EN). Mobile shows the Rodgau card first, as in Figma.
  - Cards: the Figma background blur on the white cards has no visible effect and is left out; buttons are pushed to the bottom so they line up when the texts differ in length.
  - Figma has a background blur on the intro text box with only the page colour behind it; left out (no visible effect).
- **News**
  - **No posts:** with nothing published the list is replaced by an empty state (`components/EmptyState`, not in Figma): news icon, "Bald gibt es hier Neuigkeiten" / "News is on its way", a short text and a contact button, and under it three cards leading on to the services, the forms and the careers page. To look at it while there are posts: `/design-system#news-empty`. Text in `content/news.js` (`empty`).
  - **The six Figma posts are not on the site** (removed December 2026, differs from Figma): they were placeholders ("John Doe", 22 September 2025). The site starts with no posts on all three companies, in the Node version and in the PHP version (the setup no longer offers "sample news"), so the News page shows the empty state above until real posts are added. Their photos stay in `public/images/news/`.
  - Posts are managed in `/admin` (stored in `data/news.json`; PHP: the database), one slug per post for both languages (`/aktuelles/<slug>`, `/en/news/<slug>`), so the language switcher keeps the post. Posts are prerendered and rebuilt when something changes in the admin. Without posts, any `/aktuelles/<slug>` address shows the 404 page.
  - Dates are stored as `2025-09-22` and written per language ("September 22, 2025" / "22. September 2025"); Figma shows the English format on the German page too.
  - Post page "Read More" shows the two newest other posts (Figma shows the first two posts, including the one being read).
  - "Other Posts" box: the 4 newest posts, the two rights pages and the care service posts, under their titles from `/admin/care` (Figma's box had its own German labels, "Häusliche Pflege", "Vorsorgepflege" …, that differed from the Services page).
  - The Figma tablet and mobile post frames have no consultation banner (desktop has one), so it's hidden below 1200px. Remove the `.banner { display: none }` rule in the post page CSS to show it everywhere.
  - Vertical post cards: the title box is a fixed two-line height in Figma, kept (`min-height`) so cards side by side line up; the fixed four-line summary box isn't (longer summaries would be cut off).
  - The post page opts out of the dev-only instant-navigation check (`export const instant = false`): every post is prerendered, so there is nothing to stream.
  - The page section backgrounds in Figma (page colour at 49% plus a fade and a background blur) sit on the page colour and have no visible effect; left out.
- **Contact**
  - The form has no backend yet: submitting checks the required fields and sends nothing (nothing goes into the URL). Connect it in `components/ContactForm/ContactForm.js` (`handleSubmit`). Figma has no success or error messages; they are needed once it sends.
  - The two name fields share the "Your Name" label; each field is announced by its own placeholder text ("First Name", "Last Name").
  - The "Privacy Policy" link goes to the privacy policy. When the form gets a backend, complete its "Contact" section (`content/legal/privacy.js`).
  - Emergency pill: a `tel:` link to the emergency number. The phone number and email in the green box are links too.
  - Mobile: the intro content is taller than Figma's 718px frame minus its padding, so Figma draws it about 20px from the edges. Built as drawn (20px padding, the band stays 718px).
  - Mobile Locations card button says "View Locations" (Figma mobile frame). There is no German mobile frame, so German phones keep the full label.
  - The Locations card spreads its content over the card height as in Figma, so the Careers card sets the height of both.
  - Privacy note: two lines in English, one in German, as in Figma.
  - Photos are decorative (empty `alt`). The hero photo from Figma is 1024px wide; it sits behind a blur, so the size doesn't show.
- **Careers**
  - **No open jobs:** the openings list is replaced by an empty state (`components/EmptyState`, not in Figma): "Zurzeit keine offenen Stellen" / "No open positions right now" and a button to the application form below for an unsolicited application. Text in `content/careers.js` (`openings.empty`).
  - Jobs and internships are managed in `/admin` (stored in `data/jobs.json` and `data/internships.json`, first filled from `content/job-listings.js`), one slug per job for both languages (`/karriere/<slug>`, `/en/careers/<slug>`), all prerendered. Their photos are photos the site already had.
  - **Benefits and trainings** (client, December 2026, sent as images; not in Figma): what we offer employees and trainees (`careers/Benefits.js`, cards with icons after the client's mockup; on phones the icon is beside the text) and the two trainings compared (`careers/TrainingCards.js`, one card each after the client's mockup), between the openings and the form. Text in `content/careers.js`.
  - German page: Figma has "Karriere" as both the eyebrow and the title (English: "Careers" / "Grow with us"). Built as in Figma; a German title is needed.
  - The application form has no backend yet (same as the contact form): connect it in `components/ApplicationForm/ApplicationForm.js`. Figma has no success or error messages.
  - "Keep my application for future roles" starts switched off, although Figma shows it on: keeping applications for later needs the applicant's active consent (GDPR).
  - The upload box accepts PDF and Word files (several at once) and shows the chosen file names. Figma draws its dashed line with the brand gradient; CSS dashed lines take one colour, so the light end is used.
  - Job cards: vertical on desktop and phones, image on the left on tablets (Figma). The fixed summary height in the Figma cards isn't copied (see News); cards in a row or stack still share one height.
  - "Meet our team" links to `/team` (no design yet, 404), like the About page. The red dashed border around the team photo is left out.
  - Job post "Apply Now" goes to the form on the Careers page (`#apply`). "Our Job Openings" lists all jobs; "Other Posts" starts closed, as in Figma.
  - Text fixes: English "(12 months, You can …)" written with a lower-case "you"; German job text "motivated" written "motivierte"; the empty last bullet under "Your tasks" is left out. "Your contact person" is plain text in Figma (not a heading like "Your profile"); kept.
- **Care rights posts** (`/rechte-pflegebeduerftige`, `/rechte-pflegepersonen`, `/en/care-receiver-rights`, `/en/care-taker-rights`)
  - Both posts share `components/RightsPost`; the text is in `content/rights.js` (generated once from the Figma text, edit it there). Author and date are the same placeholders as on the news posts. The header photos are the ones from the two Care pages (same files in Figma).
  - Tablet and mobile have the Figma "Navigate To" box under the header: closed at first, a grid of links to each topic when open (four columns on tablets, two on phones). Desktop has none, as in Figma.
  - "Navigate To" on the receiver post: Figma lists eight buttons and leaves out "DiPA"; DiPA is added so every topic can be reached (it sits alone in a third row on tablets). The German labels ("Navigieren zu", "Einleitung", the topic names) are not in Figma: they are the German topic titles without the part in brackets. Please confirm.
  - Figma has 24px space above and below "Navigate To" on three frames and none on the receiver mobile frame; 24px is used on all.
  - The "Read More" boxes start closed; the long text is the open state of the Figma component.
  - Text fixes: English receiver "are aids make home care …" written "Care aids make …"; German "Wohnraumanspassung" written "Wohnraumanpassung", "genutzten haben" written "genutzt haben", taker intro "einräumen … ein" written "räumen … ein"; a leading space removed in the German DiPA text.
  - Taker post, "Job-protected leave": Figma repeats the "Accident insurance" note from "Social security" (English and German); the copy is left out.
  - Receiver post, "Day & Night Care": its paragraph in Figma is the same as the one under "Short-Term Care" (English and German). Kept as in Figma; **the real text is needed.**
  - The banner keeps the Figma size per frame (370 / 466 / 553px). Figma uses 20px banner text on the tablet frame; the shared banner uses 18px below 1200px, as on the other pages.
- **Resources menu** (client, December 2026; not in Figma): the header's "Ressourcen" / "Resources" opens a list with the news, the page "Formulare und Downloads" (`/ressourcen`, `/en/resources`) and the forms, which stay on the insurers' own sites. Looks like the top bar's language dropdown; in the mobile menu it opens inside the panel (`components/Header/NavMenu.js`). Forms and texts: `content/resources.js`.
- **Header menu** keeps the Figma hover (bold, slightly larger) without shifting neighbouring items. At large text sizes the menu wraps to two lines instead of overflowing.
- **404 page** (`app/[site]/[lang]/not-found.js`, `NotFoundContent.js`): **not in Figma**, built from the site's own parts: the monogram divider, a large "404" in DM Serif in the brand green, the title and text styles, four of the home page's service tiles (Home, Services, News, Contact) and the emergency number. German and English, "Seite nicht gefunden | STERN" / "Page not found | STERN" in the tab (the company's short name on the other sites). It shows for a missing or hidden post and for any address that matches no page (`app/[site]/[lang]/[...missing]/page.js`, so these get the site's header and footer instead of the framework's plain page). Please review.
  - Next.js limitation: because the root layout sits under `[lang]`, Next sends 404s as an empty shell and the browser draws the page (it needs JavaScript; search engines get "noindex" either way). Unknown addresses answer with status 404; a missing post answers with 200 (the page around it is already streaming). Server-rendered 404s would need a root layout outside `[lang]`.

- **Site map** (`/sitemap`, `/en/site-map`, linked in the footer): **not in Figma**, built from the site's own parts: the head of the 404 page (monogram divider, title) and framed boxes with the links of the "Other Posts" box. Seven boxes: company, finding care, services, news, careers, contact and locations (with the other two companies' sites), and the legal pages and feedback form across the bottom. The page names come from the pages; services, the 8 newest posts and the 8 newest jobs come from the admin (in the static build from `/api/content.php`). Three boxes per row on desktop, two on tablets, one on phones. The team page is not listed until it exists: add it in `lib/site-map.js` and `lib/sitemap.js`. Please review.
- **Legal pages** (privacy, cookies, legal notice, accessibility statement): **not in Figma**, one readable column in the site's text styles (`components/LegalPage`). **The texts are drafts and need a legal review: `docs/legal-review.md` lists what to confirm.** Texts: `content/legal/`; facts per company: `config/legal.js`. A missing fact shows as a highlighted gap. Until `reviewed: true` is set for a company, its pages carry a "Draft" notice, are `noindex` and not in `/sitemap.xml`, and `build:static` prints a reminder. There is no cookie banner because the site sets no cookies for visitors; adding statistics, maps or videos from other providers changes that.
- **Feedback form** (`/feedback`): **not in Figma**, built like the application form. It needs no backend: it opens the visitor's email program with the message filled in, and nothing reaches the website. Text: `content/feedback.js`.

## Open design and content issues (from the Figma review)

Accessibility (WCAG 2.2 AA / BFSG):
- About: the on-call number is red (#F02D3A) on the cream background, about 3.6:1. Fine for large text, too low for the 18–20px it uses (needs 4.5:1).
- White text on the pale pink card (#EB9D9D) and on the light end of the gradient (#5CD0AB) fails contrast (about 2.1:1 and 1.9:1; AA needs 4.5:1). Darker shades or dark text are needed.
- Locations: the Offenbach card title colour (#00B1CC) on white is about 2.6:1, below even the 3:1 needed for large text. The Rodgau colour (#169ED8) just passes for large text (about 3.0:1).
- Justified body text (used in several Figma sections and the horizontal post card) creates uneven gaps, especially on phones and in German; left-aligned is recommended. Built as designed (justified).

Placeholder content still in Figma:
- Forms (`content/resources.js`): the client named an application for home adaptation without a link; the Barmer's is used, please confirm. The file name of the AOK's assignment form starts with "rh", which may stand for the AOK Rheinland/Hamburg: please check it is the right one for clients in Hesse.
- Home (English): the divider between the two partner logos uses the Rodgau logo where the German page has the STERN logo. The STERN logo is used in both.
- Home (German): "Zusätzliche Leistungenv" typo (fixed in the build).
- Mission: the list title "We offer you support for a self-determined life in old age" is English on the German page in Figma; the site shows our translation "Wir bieten Ihnen Unterstützung für ein selbstbestimmtes Leben im Alter" (please confirm). The list names the "Medicare Group"; please confirm.
- "Wiesbaden" in one location text (home) and on the Mission page, "John Doe" as post author, © 2024 (English) vs © 2026 (German) in the footer.
- Red dashed borders around team photos (look like a designer's note).

Missing designs:
- Team page, consultation booking, search results. (The site map, legal pages and feedback form were built without a design.)
- Behaviour of the services carousel/scroll on the home page.

## Status

- [x] Design tokens, brand config, DE/EN routing
- [x] Core components and `/design-system` overview
- [x] Home page (DE/EN, desktop / tablet / mobile)
- [x] Mission page (DE/EN, desktop / tablet / mobile)
- [x] About page (DE/EN, desktop / tablet / mobile)
- [x] Services page (DE/EN, desktop / tablet / mobile)
- [x] Care for myself (DE/EN, desktop / tablet / mobile)
- [x] Care for a loved one (DE/EN, desktop / tablet / mobile)
- [x] Locations (DE/EN, desktop / tablet / mobile)
- [x] News and news post (DE/EN, desktop / tablet / mobile)
- [x] Contact (DE/EN, desktop / tablet / mobile; form not connected)
- [x] Careers and job post (DE/EN, desktop / tablet / mobile; form not connected)
- [x] Care rights posts (DE/EN, desktop / tablet / mobile)
- [x] SEO basics (metadata, hreflang, sitemap, robots, structured data; domain to be set)
- [x] `/admin` for news posts and jobs (add, edit, hide, delete, text formatting) and the care service posts (edit); login to be changed; needs a host with a lasting disk
- [x] Offenbach and Rodgau domains (colours, gradient, logos; contact details, names and final logos to come)
- [x] Empty states for news and careers (not in Figma)
- [x] Site map page (not in Figma)
- [x] Feedback form (not in Figma)
- [ ] Legal pages: built with draft texts (not in Figma); facts to fill in and legal review open (`docs/legal-review.md`)
- [ ] Forms backend, search, analytics (if any; needs a cookie banner)
