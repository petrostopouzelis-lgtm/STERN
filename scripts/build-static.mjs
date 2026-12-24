/**
 * Builds the sites for PHP hosting (docs/php-hosting.md):
 *
 *   npm run build:static                  all three companies
 *   npm run build:static -- offenbach     one company (or NEXT_PUBLIC_BRAND=offenbach npm run build:static)
 *
 * For each company: `next build` with NEXT_PUBLIC_BRAND, then deploy/<company>/
 * with everything the webspace needs: the pages under their public addresses,
 * .htaccess, the content API and the admin (hosting/). Upload that folder's
 * content. It never contains api/config.php or uploaded images, so uploading a
 * new build leaves the host's own files alone.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { htaccess } from "./htaccess.mjs";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BRANDS = ["frankfurt", "offenbach", "rodgau"]; // ids in config/brands.js
const SLUG = "__SLUG__"; // lib/post-template.js
const at = (...parts) => path.join(ROOT, ...parts);

const args = process.argv.slice(2);
const wanted = args.length ? args : process.env.NEXT_PUBLIC_BRAND ? [process.env.NEXT_PUBLIC_BRAND] : BRANDS;
const unknown = wanted.filter((id) => !BRANDS.includes(id));
if (unknown.length) {
  console.error(`Unknown company: ${unknown.join(", ")}. Use ${BRANDS.join(", ")}.`);
  process.exit(1);
}
for (const brand of wanted) await build(brand);

async function build(brand) {
  console.log(`\n=== ${brand} ===`);
  await rm(at("out"), { recursive: true, force: true });
  const next = spawnSync(process.execPath, [at("node_modules/next/dist/bin/next"), "build"], {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_BRAND: brand },
  });
  if (next.status !== 0) process.exit(next.status ?? 1);

  const out = at("out");
  const dest = at("deploy", brand);
  const data = JSON.parse(await readFile(path.join(out, "build-data.json"), "utf8"));
  const posts = { news: data.routes.news, jobs: data.routes.careers, care: data.routes.services };
  const addresses = { ...posts, internships: posts.jobs }; // among the jobs: same addresses, same page (api/page.php)
  await rm(dest, { recursive: true, force: true });

  // the PHP side first (without a local config.php, which belongs to one host)
  await cp(at("hosting"), dest, { recursive: true, filter: (file) => path.basename(file) !== "config.php" });

  // files every page uses
  for (const name of ["_next", "brand", "icons", "images", "favicon.ico", "robots.txt"]) await cp(path.join(out, name), path.join(dest, name), { recursive: true });
  // browsers and phones also ask for these two at the root (the admin too): the company's own
  const own = path.join(dest, "icons", brand); // Frankfurt's are in icons/ itself
  const icons = existsSync(own) ? own : path.join(dest, "icons");
  for (const name of ["favicon.ico", "apple-touch-icon.png"]) await cp(path.join(icons, name), path.join(dest, name));
  await writeFile(path.join(dest, "_next/static/.htaccess"), `<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n`);

  // pages under their public addresses
  const templates = path.join(dest, "api/templates");
  await mkdir(templates, { recursive: true });
  await mkdir(path.join(dest, "_en"), { recursive: true });
  const page = (lang, name) => path.join(out, brand, lang, `${name}.html`);
  const pages = (await readdir(path.join(out, brand, "de"))).filter((name) => name.endsWith(".html")).map((name) => name.slice(0, -5));
  await cp(path.join(out, brand, "de.html"), path.join(dest, "index.html"));
  await cp(path.join(out, brand, "en.html"), path.join(dest, "en.html"));
  await cp(page("de", "error-404"), path.join(dest, "404.html"));
  await cp(page("en", "error-404"), path.join(templates, "404-en.html"));
  for (const { slug, de } of Object.values(data.routes)) {
    if (!pages.includes(slug)) continue; // not designed yet
    await cp(page("de", slug), path.join(dest, `${de}.html`));
    await cp(page("en", slug), path.join(dest, "_en", `${slug}.html`));
  }

  // what api/page.php and api/sitemap.php fill in
  for (const [type, route] of Object.entries(posts))
    for (const lang of ["de", "en"]) {
      const html = await readFile(page(lang, `${route.slug}/${SLUG}`), "utf8");
      checkTemplate(html, `${type}-${lang}`);
      await writeFile(path.join(templates, `${type}-${lang}.html`), html);
    }
  await cp(path.join(out, "sitemap.xml"), path.join(templates, "sitemap.xml"));

  await writeFile(path.join(dest, ".htaccess"), htaccess({ routes: data.routes, pages, posts }));
  await writeFile(
    path.join(dest, "api/lib/site.json"),
    JSON.stringify(
      {
        ...data.brand,
        paths: Object.fromEntries(Object.entries(addresses).map(([type, route]) => [type, { de: `/${route.de}`, en: `/en/${route.slug}` }])),
      },
      null,
      2
    )
  );
  await writeFile(path.join(dest, "api/lib/seed.json"), JSON.stringify(data.seed, null, 2));

  // the admin shares its look, words and text format with the Node admin
  const assets = path.join(dest, "admin/assets");
  await cp(at("app/admin/admin.css"), path.join(assets, "admin.css"));
  await cp(at("styles/tokens.css"), path.join(assets, "tokens.css")); // the site's tokens, for the preview card (as app/admin/layout.js)
  await cp(at("lib/rich-text.js"), path.join(assets, "rich-text.js"));
  await cp(at("lib/slug.js"), path.join(assets, "slug.js"));
  await writeFile(path.join(assets, "fonts.css"), await adminFonts(path.join(out, "_next/static/chunks")));
  const { dictionaries } = await import(`data:text/javascript;base64,${(await readFile(at("app/admin/_lib/dictionary.js"))).toString("base64")}`);
  await writeFile(path.join(dest, "api/lib/dictionary.json"), JSON.stringify(dictionaries, null, 2));

  console.log(`\nReady to upload: deploy/${brand}/`);
  if (!data.brand.urlIsSet) {
    console.warn(`\n!  No address set for ${brand}: canonical links, previews and the sitemap point to ${data.brand.siteUrl}.\n   Set NEXT_PUBLIC_SITE_URL${brand === "frankfurt" ? "" : `_${brand.toUpperCase()}`} (see .env.example) and build again before uploading.`);
  }
  if (!data.legalReviewed) console.warn(`\n!  The legal pages of ${brand} are still drafts: see docs/legal-review.md and config/legal.js.`);
}

/* The site's fonts (next/font puts them into the build) for the admin's stylesheet. */
async function adminFonts(folder) {
  const sheets = (await readdir(folder)).filter((name) => name.endsWith(".css"));
  const css = (await Promise.all(sheets.map((name) => readFile(path.join(folder, name), "utf8")))).join("");
  const faces = [...new Set(css.match(/@font-face\{font-family:["']?DM S[^}]*\}/g))].map((face) => face.replaceAll("url(../", "url(/_next/static/"));
  if (!faces.length) throw new Error("The fonts for the admin are not in the build's CSS any more.");
  return `${faces.join("\n")}\n:root { --font-dm-sans: "DM Sans", "DM Sans Fallback"; --font-dm-serif-text: "DM Serif Text"; }\n`;
}

/* Next.js writes the page data in pieces. A marker cut in two by that would stay
   in the page, so stop here if it ever happens. */
function checkTemplate(html, name) {
  const marker = /__(SLUG|TITLE|EXCERPT|DESCRIPTION|IMAGE|AUTHOR|DATE|BODY_HTML)__/g;
  const chunks = [...html.matchAll(/self\.__next_f\.push\((\[1,.*?\])\)<\/script>/gs)].map((match) => JSON.parse(match[1])[1]);
  const count = (text) => (text.match(marker) || []).length;
  const separate = chunks.reduce((sum, chunk) => sum + count(chunk), 0);
  if (!separate || separate !== count(chunks.join(""))) throw new Error(`Template ${name}: a marker is split between two data chunks or missing.`);
}
