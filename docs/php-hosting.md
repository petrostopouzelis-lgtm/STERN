# Hosting without Node.js: PHP + MySQL webspace

For classic shared hosting such as United Domains Webspace S. The site is built on your computer into
plain files, one folder per company, and uploaded. On the host, PHP and MySQL do what needs a server:
`/admin` and the news, jobs, internships and care services.

```
your computer                                   webspace
npm run build:static -- offenbach   ──upload──▶  pages, images, .htaccess
                                                 /admin            PHP admin   ─┐
                                                 /api/content.php  JSON API    ─┼─ MySQL
                                                 /media/           uploads     ─┘
```

A new post, job or photo is online as soon as it is saved. A new build is only needed for code, page
text (`content/`, `dictionaries/`) or design.

The Node version (`npm run dev`, `npm run build` + `npm start`) still works as before, with its own
admin and its own storage. The two admins don't share content.

## What the host needs

Check these in the hosting panel first; they depend on the package and were not checked for yours:

- PHP **8.1 or newer** with the extensions `pdo_mysql`, `mbstring`, `fileinfo` and `gd` (usually all there;
  `/admin/install.php` says if one is missing). `exif` is optional: it turns sideways phone photos upright.
- One MySQL (5.7+) or MariaDB (10.3+) database. One is enough for all three sites, see below.
- Apache with `.htaccess` and `mod_rewrite`.
- An SSL certificate for the domain. The admin must only be used over `https://`.

## Set up a site

The example is Offenbach; `frankfurt` and `rodgau` work the same. Each company is its own build in its
own folder, and the domain points to that folder. The site must be at the top of its domain
(`https://example.de/`), not in a subfolder of it.

### 1. Set the addresses, once

Create a file `.env.local` in the project (it is not committed) with the live addresses, without a slash
at the end. Fill in all three: the sites link to each other.

```
NEXT_PUBLIC_SITE_URL=https://www.…            # Frankfurt
NEXT_PUBLIC_SITE_URL_OFFENBACH=https://www.…
NEXT_PUBLIC_SITE_URL_RODGAU=https://www.…
```

### 2. Build

```bash
npm install
npm run build:static -- offenbach     # without a name: all three
```

The result is `deploy/offenbach/`. `NEXT_PUBLIC_BRAND=offenbach npm run build:static` does the same.

### 3. Create the database

Create a MySQL database in the hosting panel and note its **host name, database name, user and password**.
The host name is often not `localhost`.

### 4. Upload

Upload the **content** of `deploy/offenbach/` to the folder the domain points to, by SFTP or FTPS.
`.htaccess` files must come along: some programs hide files that start with a dot.

### 5. Fill in `api/config.php`, on the host

Copy `api/config.example.php` to `api/config.php` **on the webspace** and fill in the database details and a
`setup_key` (any random text of 20 characters or more).

This file has the database password. It is in `.gitignore`, the build never contains it, and `.htaccess`
keeps it from being opened. Don't send it by e-mail and don't commit it.

### 6. Run the setup

Open `https://<domain>/admin/install.php`, enter the `setup_key` and choose a username and a password of at
least 12 characters. This creates the tables and adds the current jobs and internships (first box,
ticked) and, if you tick the second box, the design's sample news posts. Afterwards the page only leads to the login. Then empty `setup_key` in
`api/config.php`.

If the page says the `media` folder is not writable, give that folder write permission (755, or 775 if that
is not enough) in the FTP program.

### 7. Check

- `https://<domain>/` and `/en` open, `/news` leads to `/aktuelles`, and `/something` shows the 404 page.
- `https://<domain>/api/config.php` answers **403 Forbidden**. If it shows an empty page instead, the host
  ignores `.htaccess`: don't go live, ask the host.
- A test post with a photo, created in `/admin`, appears on the news page. Delete it again.
- The privacy policy, cookie policy, legal notice and accessibility statement are complete and reviewed: no "Draft" notice and no
  yellow gaps ([legal-review.md](legal-review.md)). The site must not go live without a legal notice and privacy policy.
- `http://` leads to `https://`. If the panel has no option for this, remove the `#` from the two lines
  under "HTTPS" in `.htaccess`. Better do that in `scripts/htaccess.mjs`, or the next upload undoes it.

## Publish a new version

Build and upload again, over the old files. `api/config.php` and the uploaded images in `media/` are not
part of the build, so they stay. **Don't let the upload program delete files that are missing in the
build** ("mirror", "synchronise"), or exclude `api/config.php` and `media/`.

Old files in `_next/static/` can stay for a few days (visitors may still have an old page open) and be
deleted now and then.

## Several sites, one database

- **Own posts per site (default idea):** give each site its own `table_prefix` in `api/config.php`, for
  example `frankfurt_`, `offenbach_`, `rodgau_`. Each has its own admin and login.
- **The same posts on all sites:** use the same database details and the same `table_prefix` everywhere and
  run the setup once. One site keeps the photos; on the others set `media_dir` to that site's `media`
  folder (path on the webspace) and `media_url` to its address (`https://www.…/media/`). Both admins then
  show and change the same content. This only works if the sites are in the same webspace.

## Backups

Content is in two places: the **database** (export it in the panel or with phpMyAdmin) and the **`media/`
folder** (download it). Ask the host how often and how long it keeps backups of both.

## Forgotten password

There is no reset by e-mail. Empty the table `<prefix>users` in phpMyAdmin, set a `setup_key` again and open
`/admin/install.php`. Posts stay; untick both boxes. Ten wrong passwords lock the login for that
visitor for 15 minutes.

## If something goes wrong

| What you see | Likely reason |
|---|---|
| "500 Internal Server Error" on every page | The host does not allow the `Options` line in `.htaccess`: delete it there and in `scripts/htaccess.mjs`. |
| Pages open, but `/aktuelles` or `/en` is "Not Found" | `.htaccess` was not uploaded, or `mod_rewrite` is off. |
| "The admin is not available" | Look in the host's PHP error log. Usually the details in `api/config.php`, or the PHP version. |
| The news page shows "soon" although there are posts | Open `/api/content.php`: it should show the posts as JSON. `{"error":"unavailable"}` means the database can't be reached. |
| "The image is too large for this server" | Raise `upload_max_filesize` and `post_max_size` in the panel's PHP settings (10 MB is enough). |

## How it works

| Part | Where |
|---|---|
| Static build per company | `next.config.mjs` (used when `NEXT_PUBLIC_BRAND` is set), `scripts/build-static.mjs` |
| Redirects and public addresses (`proxy.node.js` in the Node version) | `scripts/htaccess.mjs`, from `lib/routes.js` |
| Pages only for one of the builds | `*.node.js` and `*.static.js` (`pageExtensions`) |
| Live posts on the pages | `lib/live-content.js`, the `Live…` components |
| Post pages | `lib/post-template.js` (templates in the build), `hosting/api/page.php` fills them in |
| JSON API, sitemap | `hosting/api/content.php`, `hosting/api/sitemap.php` |
| Admin | `hosting/admin/`, shared code in `hosting/api/lib/`; look and words come from `app/admin/`. It looks and works as the Node admin (overview, lists with tabs and search, the form with its preview); a change to one goes into the other too. The card in the form's preview copies the site's card styles in `hosting/admin/assets/preview.css` |
| Tests | `tests/hosting.test.mjs`, run by `.github/workflows/hosting.yml` on Apache, PHP 8.1 and 8.4, MySQL 8 |

Good to know:

- **Search engines** get each post's title, description, preview image and structured data from the server,
  and unknown posts answer 404. The lists and the post text itself are drawn in the browser; without
  JavaScript a post page still shows its text, but the news and job lists stay empty.
- **Links load full pages** in this version. The Node version changes pages without reloading.
- **Images** are served as they are in `public/`; there is no server to resize them. Some are 1 to 2 MB and
  should be made smaller before launch. Photos uploaded in the admin are resized to at most 2000 px.
- **The care services' own pages** can be switched on and off at the top of Care services in the admin. They
  are off to start with; the switch is stored in the `settings` table, which is created by itself on a site
  that was set up before there was one.
- **Care services** are a fixed set (`CARE_POSTS` in `content/care-posts.js`), as in the Node admin: their image
  and text can be edited, none can be added, hidden or deleted. The database only has the edited ones; the
  others show the build's text. A service added in the code therefore appears with the next upload, also on a
  site that is already set up. (Services added in the admin before this rule stay in the database, but are not
  shown any more.)
- **Contact and application forms** have no backend yet, in either version.

### Security

Passwords are stored as hashes. The session cookie is `HttpOnly`, `SameSite` and, on https, `Secure`; it
ends after 2 hours without use, and a new password ends all other sessions. Every form carries a token
against forged requests. All queries are prepared statements. Uploads must be real JPG, PNG, WebP or AVIF
pictures; they are redrawn and get a new name, and the `media` folder never runs scripts.
