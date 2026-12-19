/**
 * Tests of an assembled site (deploy/<company>/) on a real Apache with PHP and
 * MySQL, from the first setup to a deleted post. They run in GitHub Actions
 * (.github/workflows/hosting.yml), which prepares the server:
 *
 *   BASE_URL       the site, e.g. http://localhost:8080
 *   SETUP_KEY      setup_key of its api/config.php; the database is empty
 *   PAGES_DIR      optional: folder that gets a copy of the admin pages, to look at
 *   CHROME         optional: browser to draw pages with
 *
 * Don't point them at a live site: they create and delete content.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { promisify } from "node:util";

const { BASE_URL: BASE, SETUP_KEY, PAGES_DIR, CHROME } = process.env;
if (!BASE || !SETUP_KEY) throw new Error("Set BASE_URL and SETUP_KEY (see the top of this file).");

const USER = "redaktion";
const PASSWORD = "nur-fuer-den-test-1";
const PHOTO = readFileSync(new URL("../public/images/careers/job-nurse.jpg", import.meta.url));

/* ---------- a small browser: cookies, forms ---------- */

class Client {
  cookies = new Map();

  async request(address, options = {}) {
    const response = await fetch(new URL(address, BASE), {
      redirect: "manual",
      ...options,
      headers: { ...options.headers, cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; ") },
    });
    for (const line of response.headers.getSetCookie()) {
      const [, name, value] = line.match(/^([^=]+)=([^;]*)/);
      this.cookies.set(name, value);
    }
    return { status: response.status, headers: response.headers, location: response.headers.get("location"), text: await response.text() };
  }

  get = (address) => this.request(address);

  /** Sends a form with the page's token. Files are Blobs. */
  async post(address, fields, { page = address, token } = {}) {
    const body = new FormData();
    body.set("csrf", token ?? (await this.get(page)).text.match(/name="csrf" value="([^"]+)"/)?.[1] ?? "");
    for (const [name, value] of Object.entries(fields)) value instanceof Blob ? body.set(name, value, value.name) : body.set(name, value);
    return this.request(address, { method: "POST", body });
  }

  login = (password = PASSWORD, username = USER) => this.post("/admin/login.php", { username, password });
}

const visitor = new Client();
const admin = new Client();
const photo = (name = "photo.jpg", type = "image/jpeg", content = PHOTO) => new File([content], name, { type });
const draw = async (address) => (await promisify(execFile)(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", "--virtual-time-budget=8000", "--dump-dom", BASE + address], { maxBuffer: 1e8 })).stdout;
const api = async () => JSON.parse((await visitor.get("/api/content.php")).text);
const keep = (name, html) => {
  if (!PAGES_DIR) return;
  mkdirSync(PAGES_DIR, { recursive: true });
  writeFileSync(path.join(PAGES_DIR, name), html);
};
const entry = (more = {}) => ({
  date: "2026-01-15",
  author: "Erika Muster",
  slug: "",
  de_title: 'Größe & "Ä" </script><b>',
  de_excerpt: "Kurz & gut: ein Beitrag mit $1 und __TITLE__.",
  de_lead: "",
  de_body: "## Überschrift\n\n- eins\n- ==zwei==\n\nEin <i>Absatz</i>.",
  en_title: "Own post",
  en_excerpt: "Short & sweet.",
  en_lead: "",
  en_body: "Text",
  image: photo(),
  ...more,
});

/* ---------- static pages ---------- */

test("pages, redirects and 404 pages", async () => {
  for (const [address, text] of [["/", '<html lang="de"'], ["/aktuelles", '<html lang="de"'], ["/en", '<html lang="en"'], ["/en/news", '<html lang="en"'], ["/sitemap", 'href="/leistungen"'], ["/en/site-map", 'href="/en/services"'], ["/datenschutz", "Datenschutzerklärung"], ["/impressum", "DDG"], ["/cookie-richtlinie", "stern-a11y"], ["/barrierefreiheit", "BFSG"], ["/en/feedback", "mailto:"], ["/robots.txt", "Sitemap:"]]) {
    const { status, text: body } = await visitor.get(address);
    assert.equal(status, 200, address);
    assert.ok(body.includes(text), address);
  }
  for (const [from, to] of [["/news", "/aktuelles"], ["/news/x", "/aktuelles/x"], ["/de", "/"], ["/de/aktuelles", "/aktuelles"], ["/de/careers/x", "/karriere/x"], ["/aktuelles/", "/aktuelles"], ["/aktuelles.html", "/aktuelles"], ["/site-map", "/sitemap"], ["/legal-notice", "/impressum"], ["/index.html", "/"], ["/en.html", "/en"], ["/admin", "/admin/"]]) {
    const { status, location } = await visitor.get(from);
    assert.equal(status, 301, from);
    assert.equal(new URL(location, BASE).pathname, to, from);
  }
  for (const [address, lang] of [["/gibt-es-nicht", "de"], ["/en/nope", "en"], ["/_en/news.html", "de"], ["/images/", "de"], ["/aktuelles/a/b", "de"]]) {
    const { status, text } = await visitor.get(address);
    assert.equal(status, 404, address);
    assert.ok(text.includes(`<html lang="${lang}"`), address);
  }
  for (const address of ["/admin/gibt-es-nicht", "/admin/pages"]) {
    const { status, text } = await visitor.get(address);
    assert.equal(status, 404, address);
    assert.ok(text.includes("Seite nicht gefunden") && text.includes('href="/admin/"'), `${address}: the admin's own 404 page`);
  }
});

test("settings, library and templates can't be opened", async () => {
  for (const address of ["/api/config.php", "/api/config.example.php", "/api/lib/core.php", "/api/lib/seed.json", "/api/lib/schema.sql", "/api/templates/news-de.html", "/api/.htaccess", "/.htaccess"]) {
    const { status, text } = await visitor.get(address);
    assert.ok([403, 404].includes(status), `${address}: ${status}`);
    assert.ok(!text.includes("db_password") && !text.includes("CREATE TABLE"), address);
  }
});

/* ---------- setup and login ---------- */

test("before the setup the site works and the API says so without details", async () => {
  const { status, text } = await visitor.get("/api/content.php");
  assert.equal(status, 503);
  assert.equal(text, '{"error":"unavailable"}');
  assert.equal((await visitor.get("/aktuelles/x")).status, 503);
  assert.equal((await visitor.get("/sitemap.xml")).status, 200);
  const broken = await visitor.get("/admin/login.php");
  assert.ok(!/SQLSTATE|Stack trace/.test(broken.text));
});

test("setup needs the key and works once", async () => {
  const fields = { username: USER, password: PASSWORD, again: PASSWORD, openings: "1" };
  keep("install.html", (await admin.get("/admin/install.php")).text);
  assert.equal((await admin.post("/admin/install.php", { ...fields, setup_key: "wrong" })).status, 422);
  assert.equal((await admin.post("/admin/install.php", { ...fields, setup_key: SETUP_KEY, password: "kurz", again: "kurz" })).status, 422);
  const done = await admin.post("/admin/install.php", { ...fields, setup_key: SETUP_KEY });
  assert.equal(done.status, 303, done.text);
  assert.equal((await admin.get("/admin/install.php")).location, "/admin/login.php");

  const { news, jobs, internships, care } = await api();
  assert.equal(news.length, 0); // no sample news: posts are added in the admin
  assert.deepEqual(jobs.map((one) => one.slug), ["pflegefachkraft", "pflegefachassistenz", "pflegehilfskraft"]);
  assert.deepEqual(internships.map((one) => one.slug), ["ausbildung-pflegefachfrau-pflegefachmann", "ausbildung-pflegefachassistenz"]);
  assert.equal(care.length, 7);
  assert.equal(care[0].slug, "treatment-care");
  assert.match(jobs[0].contact.mobile.href, /^tel:\+49/);
  assert.ok(!("mock" in jobs[0]) && !("hidden" in jobs[0]));
});

test("login, its limits and the protection of forms", async () => {
  keep("login.html", (await visitor.get("/admin/login.php")).text);
  for (const address of ["/admin/", "/admin/edit.php?type=news", "/admin/password.php"]) assert.equal((await visitor.get(address)).location, "/admin/login.php", address);

  assert.equal((await admin.login("falsch")).status, 401);
  assert.equal((await admin.post("/admin/login.php", { username: USER, password: PASSWORD }, { token: "x" })).status, 403);
  const before = (await admin.get("/admin/login.php"), admin.cookies.get("stern_admin"));
  const done = await admin.login();
  assert.equal(done.location, "/admin/");
  assert.notEqual(admin.cookies.get("stern_admin"), before, "new session id");
  const cookie = done.headers.getSetCookie().join();
  assert.match(cookie, /HttpOnly/i);
  assert.match(cookie, /SameSite=Lax/i);

  const list = await admin.get("/admin/");
  assert.equal(list.status, 200);
  assert.match(list.headers.get("content-security-policy"), /script-src 'self'/);
  assert.match(list.headers.get("cache-control"), /no-store/);
  assert.equal(list.headers.get("x-frame-options"), "DENY");
  keep("overview.html", list.text);
  // the overview, as the Node admin's /admin
  for (const text of ['aria-current="page"', 'id="ov-news"', 'id="ov-jobs"', 'id="ov-internships"', 'href="/admin/edit.php?type=jobs"', 'href="/admin/edit.php?type=news"']) assert.ok(list.text.includes(text), text);
  keep("list-news.html", (await admin.get("/admin/?type=news")).text); // empty yet: no news to start with
  const jobs = (await admin.get("/admin/?type=jobs")).text;
  keep("list-jobs.html", jobs);
  for (const text of ['data-tab="mock"', "data-search", "data-count"]) assert.ok(jobs.includes(text), text);
  for (const address of ["/admin/assets/fonts.css", "/admin/assets/tokens.css", "/admin/assets/preview.css", "/admin/assets/admin.css", "/admin/assets/php.css", "/admin/assets/admin.js", "/admin/assets/rich-text.js", "/admin/assets/slug.js"]) assert.equal((await admin.get(address)).status, 200, address);
});

/* ---------- content ---------- */

const post = "/admin/edit.php?type=news";
let image;

test("a news post is created, with its picture, page and sitemap entry", async () => {
  const form = (await admin.get(post)).text;
  keep("edit-news.html", form);
  for (const text of ["data-preview", 'role="tablist"', 'id="panel-en" role="tabpanel"', "ad-drop-empty", "data-counter", "ad-affix-pre"]) assert.ok(form.includes(text), text);
  const bad = await admin.post(post, entry({ de_title: "", date: "2026-02-31", image: "" }));
  assert.equal(bad.status, 422);
  assert.match(bad.text, /id="de_title-error"/);
  assert.match(bad.text, /id="date-error"/);
  keep("edit-errors.html", bad.text);
  const noImage = await admin.post(post, entry({ image: "" }));
  assert.match(noImage.text, /id="image-error"/);

  const done = await admin.post(post, entry());
  assert.equal(done.status, 303, done.text);
  const [item] = (await api()).news;
  assert.equal(item.slug, "own-post");
  assert.equal(item.de.title, 'Größe & "Ä" </script><b>');
  assert.equal(item.de.body, entry().de_body);
  image = item.image;
  assert.match(image, /^\/media\/own-post-[a-f0-9]{12}\.(webp|jpg)$/);
  const picture = await fetch(BASE + image);
  assert.equal(picture.status, 200);
  assert.match(picture.headers.get("content-type"), /^image\//);

  assert.match((await admin.post(post, entry())).text, /id="slug-error"/, "address taken");
  const sitemap = (await visitor.get("/sitemap.xml")).text;
  assert.match(sitemap, /\/aktuelles\/own-post<\/loc>/);
  assert.match(sitemap, /\/en\/news\/own-post<\/loc>/);
});

test("the post's page has its own title, preview and structured data", async () => {
  const { status, text } = await visitor.get("/aktuelles/own-post");
  assert.equal(status, 200);
  assert.match(text, /<title>Größe &amp; &quot;Ä&quot; &lt;\/script&gt;&lt;b&gt; \| /);
  assert.ok(text.includes('content="Kurz &amp; gut: ein Beitrag mit $1 und __TITLE__."'));
  assert.match(text, new RegExp(`property="og:image" content="https?://[^"]+${image}"`));
  assert.match(text, /rel="canonical" href="https?:\/\/[^"]+\/aktuelles\/own-post"/);
  assert.ok(text.includes("<h2>Überschrift</h2><ul><li>eins</li><li><strong>zwei</strong></li></ul><p>Ein &lt;i&gt;Absatz&lt;/i&gt;.</p>"));
  for (const marker of ["__SLUG__", "__EXCERPT__", "__DESCRIPTION__", "__IMAGE__", "__DATE__", "__AUTHOR__", "__BODY_HTML__"]) assert.ok(!text.includes(marker), marker);

  const data = [...text.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs)].flatMap((match) => JSON.parse(match[1]));
  assert.ok(JSON.stringify(data).includes(JSON.stringify('Größe & "Ä" </script><b>')));
  const embedded = JSON.parse(text.match(/<script id="live-content"[^>]*>(.*?)<\/script>/s)[1]);
  assert.equal(embedded.news[0].slug, "own-post");
  // every piece of page data is still a valid script
  for (const [, code] of text.matchAll(/<script>(.*?)<\/script>/gs)) new Function(code);

  assert.equal((await visitor.get("/en/news/own-post")).status, 200);
  assert.equal((await visitor.get("/aktuelles/gibt-es-nicht")).status, 404);
  assert.equal((await visitor.get("/karriere/own-post")).status, 404, "a post is no job");
});

test("a browser draws lists and posts from the database", { skip: !CHROME }, async () => {
  assert.match(await draw("/aktuelles"), /<h2[^>]*>Größe &amp; "Ä" &lt;\/script&gt;&lt;b&gt;/);
  const page = await draw("/aktuelles/own-post");
  assert.match(page, /<h1[^>]*>Größe &amp; "Ä" &lt;\/script&gt;&lt;b&gt;<\/h1>/);
  assert.match(page, /<title>Größe &amp; "Ä"|<title>Größe &amp; &quot;Ä/);
  const careers = await draw("/en/careers");
  for (const text of ["Nursing Assistant", ">Job</span>", ">Internship</span>"]) assert.ok(careers.includes(text), text);
  assert.match(await draw("/karriere/ausbildung-pflegefachassistenz"), /<h1[^>]*>Ausbildung/);
  assert.match(await draw("/sitemap"), /href="\/aktuelles\/own-post"/);
});

test("uploads: only real pictures, drawn anew", async () => {
  const php = "<?php echo 'ausgefuehrt';";
  for (const file of [photo("shell.php", "image/jpeg", php), photo("shell.jpg", "image/jpeg", php), photo("x.svg", "image/svg+xml", "<svg xmlns='http://www.w3.org/2000/svg'><script>1</script></svg>")]) {
    const answer = await admin.post(post, entry({ slug: "upload-test", image: file }));
    assert.equal(answer.status, 422, file.name);
    assert.match(answer.text, /id="image-error"/);
  }
  // a real picture with code at its end and a .php name
  const mixed = await admin.post(post, entry({ slug: "upload-test", image: photo("shell.php", "image/jpeg", Buffer.concat([PHOTO, Buffer.from(php)])) }));
  assert.equal(mixed.status, 303);
  const address = (await api()).news.find((item) => item.slug === "upload-test").image;
  assert.ok(!address.includes("php"));
  const stored = Buffer.from(await (await fetch(BASE + address)).arrayBuffer());
  assert.ok(!stored.includes("<?php"));
  assert.ok([403, 404].includes((await visitor.get("/media/.htaccess")).status));
});

test("edit, hide, show and delete", async () => {
  const edit = `${post}&slug=own-post`;
  keep("edit-existing.html", (await admin.get(edit)).text);
  assert.equal((await admin.post(edit, entry({ en_title: "Changed", slug: "other", image: "" }))).status, 303);
  let item = (await api()).news.find((one) => one.slug === "own-post");
  assert.equal(item.en.title, "Changed");
  assert.equal(item.image, image, "picture stays");

  await admin.post(edit, entry());
  item = (await api()).news.find((one) => one.slug === "own-post");
  assert.notEqual(item.image, image);
  assert.equal((await visitor.get(image)).status, 404, "replaced picture is deleted");

  const list = "/admin/?type=news";
  await admin.post(list, { action: "hide", slug: "own-post" });
  assert.equal((await visitor.get("/aktuelles/own-post")).status, 404);
  assert.ok(!(await api()).news.some((one) => one.slug === "own-post"));
  keep("list-hidden.html", (await admin.get(list)).text);
  await admin.post(list, { action: "show", slug: "own-post" });
  assert.equal((await visitor.get("/aktuelles/own-post")).status, 200);

  assert.equal((await visitor.post(list, { action: "delete", slug: "own-post" }, { page: "/admin/login.php" })).location, "/admin/login.php", "not without login");
  assert.equal((await visitor.get("/aktuelles/own-post")).status, 200);
  await admin.post(list, { action: "delete", slug: "own-post" });
  assert.equal((await visitor.get("/aktuelles/own-post")).status, 404);
  assert.equal((await visitor.get(item.image)).status, 404);

  // no "delete all samples" any more (as in the Node admin): the button does nothing
  await admin.post(list, { action: "delete-samples" });
  assert.ok(!(await admin.get(list)).text.includes("delete-samples"));
  assert.deepEqual((await api()).news.map((one) => one.slug), ["upload-test"]);
  assert.equal((await visitor.get("/images/news/post-1.png")).status, 200, "pictures of the site stay");
});

test("jobs", async () => {
  const job = "/admin/edit.php?type=jobs";
  keep("edit-job.html", (await admin.get(job)).text);
  assert.match((await admin.post(job, entry({ contact_email: "keine-adresse" }))).text, /id="contact_email-error"/);
  assert.equal((await admin.post(job, entry({ slug: "pflegekraft", contact_name: "Frau A", contact_phone: "0176 / 12 34", contact_email: "a@example.com" }))).status, 303);
  const created = (await api()).jobs.find((one) => one.slug === "pflegekraft");
  assert.deepEqual(created.contact, { name: { de: "Frau A", en: "Frau A" }, mobile: { label: "0176 / 12 34", href: "tel:+491761234" }, email: "a@example.com" });
  assert.equal((await visitor.get("/karriere/pflegekraft")).status, 200);
});

test("internships: their own list, the jobs' addresses", async () => {
  const list = "/admin/?type=internships";
  const form = "/admin/edit.php?type=internships";
  keep("list-internships.html", (await admin.get(list)).text);
  keep("edit-internship.html", (await admin.get(form)).text);
  assert.match((await admin.post(form, entry({ slug: "pflegefachkraft" }))).text, /id="slug-error"/, "a job has this address");
  assert.match((await admin.post("/admin/edit.php?type=jobs", entry({ slug: "ausbildung-pflegefachassistenz" }))).text, /id="slug-error"/, "an internship has this address");
  assert.equal((await admin.post(form, entry({ slug: "praktikum", contact_email: "a@example.com" }))).status, 303);
  const { jobs, internships } = await api();
  assert.ok(internships.some((one) => one.slug === "praktikum") && !jobs.some((one) => one.slug === "praktikum"));
  for (const address of ["/karriere/praktikum", "/en/careers/praktikum", "/karriere/ausbildung-pflegefachassistenz"]) assert.equal((await visitor.get(address)).status, 200, address);
  assert.match((await visitor.get("/sitemap.xml")).text, /\/karriere\/praktikum<\/loc>/);
  await admin.post(list, { action: "delete", slug: "praktikum" });
  assert.equal((await visitor.get("/karriere/praktikum")).status, 404);
});

test("the care services' own pages are switched on and off together", async () => {
  const list = "/admin/?type=care";
  const address = "/leistungen/basic-care";
  const check = async (open) => {
    assert.equal((await api()).servicePages, open);
    assert.equal((await api()).care.length, 7, "the cards stay");
    for (const one of [address, "/en/services/basic-care"]) assert.equal((await visitor.get(one)).status, open ? 200 : 404, one);
    assert.equal((await visitor.get("/sitemap.xml")).text.includes(`${address}</loc>`), open);
    assert.equal((await visitor.get("/leistungen")).status, 200);
    const page = (await admin.get(list)).text;
    assert.ok(page.includes(`role="switch" aria-checked="${open}"`));
    assert.equal(page.includes(`href="${address}"`), open);
    if (CHROME) for (const one of ["/", "/leistungen", "/sitemap"]) assert.equal((await draw(one)).includes(`href="${address}"`), open, one);
  };
  await check(false); // off to start with
  keep("list-care-off.html", (await admin.get(list)).text);
  assert.equal((await visitor.post(list, { action: "pages-on" }, { page: "/admin/login.php" })).location, "/admin/login.php", "not without login");
  await check(false);
  await admin.post(list, { action: "pages-on" });
  await check(true);
  await admin.post(list, { action: "pages-off" });
  await check(false);
  await admin.post(list, { action: "pages-on" }); // for the next test
});

test("care services are a fixed set: edited, never added, hidden or deleted", async () => {
  const list = "/admin/?type=care";
  const form = "/admin/edit.php?type=care";
  const slugs = (await api()).care.map((one) => one.slug);
  assert.deepEqual(slugs, ["treatment-care", "basic-care", "home-care", "domestic-help", "preventative-care", "home-adaptation", "additional-services"]);

  const page = (await admin.get(list)).text;
  keep("list-care.html", page);
  assert.ok(page.includes("Wohnraumanpassung"));
  for (const text of ['href="/admin/edit.php?type=care"', 'value="hide"', 'value="delete"']) assert.ok(!page.includes(text), text);

  // also not by a form made by hand
  assert.equal((await admin.get(form)).location, list);
  assert.equal((await admin.post(form, entry({ slug: "neu" }), { page: list })).location, list);
  for (const action of ["hide", "delete"]) await admin.post(list, { action, slug: "basic-care" });
  assert.deepEqual((await api()).care.map((one) => one.slug), slugs);
  assert.equal((await visitor.get("/en/services/neu")).status, 404);
  assert.equal((await visitor.get("/leistungen/basic-care")).status, 200);

  // the first save stores the service, the next one changes it; the picture stays
  const edit = `${form}&slug=home-adaptation`;
  keep("edit-care.html", (await admin.get(edit)).text);
  const { image: picture } = (await api()).care.find((one) => one.slug === "home-adaptation");
  for (const title of ["Umbau", "Umbau zu Hause"]) {
    assert.equal((await admin.post(edit, entry({ de_title: title, slug: "other", image: "" }))).status, 303);
    const care = (await api()).care;
    assert.deepEqual(care.map((one) => one.slug), slugs);
    assert.equal(care[5].de.title, title);
    assert.equal(care[5].image, picture);
  }
  assert.match((await visitor.get("/leistungen/home-adaptation")).text, /<title>Umbau zu Hause \| /);
  assert.match((await visitor.get("/sitemap.xml")).text, /\/leistungen\/home-adaptation<\/loc>/);
});

test("content API: GET only, answers 304 when nothing has changed", async () => {
  const first = await visitor.get("/api/content.php");
  assert.match(first.headers.get("content-type"), /application\/json/);
  const again = await visitor.request("/api/content.php", { headers: { "if-none-match": first.headers.get("etag") } });
  assert.equal(again.status, 304);
  assert.equal((await visitor.request("/api/content.php", { method: "POST" })).status, 405);
});

test("language, new password and logout", async () => {
  const address = "/admin/password.php";
  await admin.post("/admin/session.php", { lang: "en" }, { page: address });
  const page = await admin.get(address);
  assert.match(page.text, /<html lang="en"/);
  keep("password.html", page.text);

  const other = new Client();
  await other.login();
  assert.equal((await other.get("/admin/")).status, 200);
  const next = "noch-ein-passwort-2";
  assert.equal((await admin.post(address, { current: "falsch", new: next, again: next })).status, 422);
  assert.equal((await admin.post(address, { current: PASSWORD, new: next, again: next })).status, 303);
  assert.equal((await admin.get("/admin/")).status, 200);
  assert.equal((await other.get("/admin/")).location, "/admin/login.php", "other sessions end");

  await admin.post("/admin/session.php", { logout: "1" }, { page: address });
  assert.equal((await admin.get("/admin/")).location, "/admin/login.php");

  // ten wrong passwords: locked, also for the right one
  for (let i = 0; i < 10; i++) assert.equal((await admin.login("falsch")).status, 401);
  assert.equal((await admin.login(next)).status, 429);
});
