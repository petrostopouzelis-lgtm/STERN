"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { brands, defaultBrandId } from "@/config/brands";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/admin-auth";
import { normalizeRichText } from "@/lib/rich-text";
import { slugify } from "@/lib/slug";
import { addItem, getItem, hasItem, removeItem, removeMockups, replaceItem, saveSettings, saveUpload } from "@/lib/store";
import { CARE_POSTS, seedCarePosts } from "@/content/care-posts";
import { ADMIN_LANGS } from "./_lib/dictionary";

/* Server Actions for /admin. Every action except login and the language switch
   checks the session itself. Form errors are codes (see errors in
   _lib/dictionary.js), so the page shows them in the admin's language. */

const LANG_COOKIE = "stern_admin_lang"; // read in _lib/lang.js

/* Publishes a change: fresh data for the tag, and every site page (lists, posts,
   sidebars) rebuilt on its next visit instead of serving one old copy first. */
function publish(collection) {
  updateTag(collection);
  revalidatePath("/[site]/[lang]", "layout"); // the folders in app/, not the visitor's address
  revalidatePath("/sitemap.xml");
}

const MAX_IMAGE = 8 * 1024 * 1024; // 8 MB (next.config.mjs allows 10 MB per request)
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const LISTS = { news: "/admin/news", jobs: "/admin/careers", internships: "/admin/internships", care: "/admin/care" };
const DELETABLE = ["news", "jobs", "internships"]; // the care services are a fixed set
/* jobs and internships share their address (/karriere/…), so a slug may be used once among both */
const SAME_ADDRESS = { jobs: ["jobs", "internships"], internships: ["jobs", "internships"] };

/* only admin pages as targets after an action */
const adminPath = (value, fallback) => (typeof value === "string" && /^\/admin(\/[a-z-]+)*$/.test(value) ? value : fallback);
const titleParam = (value) => encodeURIComponent(String(value ?? "").slice(0, 120));

export async function login(previous, formData) {
  const ok = checkLogin(String(formData.get("username") ?? ""), String(formData.get("password") ?? ""));
  if (!ok) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // slows down guessing
    return { error: "login", username: String(formData.get("username") ?? "") };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function setAdminLang(formData) {
  const lang = String(formData.get("lang"));
  if (!ADMIN_LANGS.includes(lang)) return;
  (await cookies()).set(LANG_COOKIE, lang, { path: "/admin", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
}

/** One news post, job or internship. Form: collection (DELETABLE), slug, title, back */
export async function deleteItem(formData) {
  await requireAdmin();
  const collection = String(formData.get("collection"));
  if (!DELETABLE.includes(collection)) return;
  await removeItem(collection, String(formData.get("slug")));
  publish(collection);
  const back = adminPath(formData.get("back"), LISTS[collection]);
  redirect(`${back}?deleted=${titleParam(formData.get("title"))}`);
}

/**
 * Hides a news post, job or internship from the website, or shows it again. A hidden post
 * stays in the admin (and keeps its address) but is left out of every list,
 * box and the sitemap, and its page shows the 404 page.
 * Form: collection, slug, hidden ("1" hide, "0" show), title, back
 */
export async function setHidden(formData) {
  await requireAdmin();
  const collection = String(formData.get("collection"));
  if (!DELETABLE.includes(collection)) return;
  const slug = String(formData.get("slug"));
  const current = await getItem(collection, slug);
  const back = adminPath(formData.get("back"), LISTS[collection]);
  if (!current) redirect(back);
  const hide = formData.get("hidden") === "1";
  const { hidden, ...rest } = current; // "hidden" is dropped when shown again
  await replaceItem(collection, slug, hide ? { ...rest, hidden: true } : rest);
  publish(collection);
  redirect(`${back}?${hide ? "hid" : "shown"}=${titleParam(current.de.title)}`);
}

/** Switches the care services' own pages on or off (config/settings.js). Form: on ("1" / "0") */
export async function setServicePages(formData) {
  await requireAdmin();
  const on = formData.get("on") === "1";
  await saveSettings({ servicePages: on });
  publish("settings");
  redirect(`${LISTS.care}?pages=${on ? "on" : "off"}`);
}

/** Every Figma mockup (the care posts are fixed: edited, never deleted). */
export async function deleteMockups(formData) {
  await requireAdmin();
  let removed = 0;
  for (const collection of DELETABLE) {
    removed += await removeMockups(collection);
    publish(collection);
  }
  redirect(`${adminPath(formData.get("back"), "/admin")}?deletedMocks=${removed}`);
}

/* ---------- reading the form ---------- */

const text = (formData, name) => String(formData.get(name) ?? "").trim();

/* The image file, if one was chosen; error code if it is missing (required) or wrong. */
function readImage(formData, required) {
  const image = formData.get("image");
  if (!image || typeof image === "string" || image.size === 0) return { image: null, error: required ? "imageMissing" : null };
  if (image.size > MAX_IMAGE) return { image: null, error: "imageSize" };
  if (!IMAGE_TYPES.includes(image.type)) return { image: null, error: "imageType" };
  return { image, error: null };
}

/**
 * Fields news posts, jobs and internships share: slug, date, author, image. A new item gets
 * its slug from the form (or the title) and needs an image; an existing one
 * keeps its slug and, without a new image, its current one.
 * Returns { values, errors }.
 */
function readCommon(formData, existing) {
  const errors = {};
  const date = text(formData, "date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "date";

  const slug = existing ? existing.slug : slugify(text(formData, "slug") || text(formData, "en_title") || text(formData, "de_title"));
  if (!slug) errors.slug = "slug";

  const { image, error } = readImage(formData, !existing);
  if (error) errors.image = error;

  return { values: { slug, date, author: text(formData, "author"), image }, errors };
}

function required(formData, names, errors) {
  for (const name of names) if (!text(formData, name)) errors[name] = "required";
}

const TEXT_REQUIRED = ["de_title", "de_excerpt", "en_title", "en_excerpt"];

/* one language of a news or care post: title, excerpt, optional lead and body
   (the body with headings, lists and highlights, lib/rich-text.js) */
function postLanguage(formData, l) {
  const lead = text(formData, `${l}_lead`);
  const body = normalizeRichText(text(formData, `${l}_body`));
  return {
    title: text(formData, `${l}_title`),
    excerpt: text(formData, `${l}_excerpt`),
    ...(lead ? { lead } : {}),
    ...(body ? { body } : {}),
  };
}

/* the fields of a job or internship: text per language (title, summary, the text with headings and
   lists, lib/rich-text.js) and the contact person (name, phone and email from the form, address from the brand) */
function readJob(formData, errors) {
  const email = text(formData, "contact_email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.contact_email = "email";

  const language = (l) => {
    const body = normalizeRichText(text(formData, `${l}_body`));
    return { title: text(formData, `${l}_title`), excerpt: text(formData, `${l}_excerpt`), ...(body ? { body } : {}) };
  };

  const brand = brands[defaultBrandId];
  const name = text(formData, "contact_name");
  const phone = text(formData, "contact_phone");
  const digits = phone.replace(/[^\d+]/g, "");
  const contact =
    name || phone || email
      ? {
          name: { de: name, en: name },
          company: { de: brand.companyName, en: brand.companyName },
          street: { de: brand.contact.street, en: brand.contact.street },
          city: brand.contact.city,
          ...(phone ? { mobile: { label: phone, href: `tel:${digits.startsWith("0") ? `+49${digits.slice(1)}` : digits}` } } : {}),
          ...(email ? { email } : {}),
        }
      : undefined;

  return { ...(contact ? { contact } : {}), de: language("de"), en: language("en") };
}

/* ---------- saving ---------- */

/* Adds a new item; returns form errors for the page, or redirects to the list. */
async function save(collection, slug, image, build) {
  const taken = { errors: { slug: "slugTaken" } };
  for (const name of SAME_ADDRESS[collection] || [collection]) if (await hasItem(name, slug)) return taken;
  try {
    const url = await saveUpload(image, slug);
    await addItem(collection, build(url));
  } catch (error) {
    if (error.message === "slug-taken") return taken;
    throw error;
  }
  publish(collection);
  redirect(`${LISTS[collection]}?saved=${encodeURIComponent(slug)}`);
}

/* Saves an existing item in its place: same slug, the new image or the current
   one, still hidden if it was. Saving a Figma mockup makes it an own post. */
async function update(collection, current, upload, build) {
  const image = upload ? await saveUpload(upload, current.slug) : current.image;
  await replaceItem(collection, current.slug, { ...build(image), ...(current.hidden ? { hidden: true } : {}) });
  publish(collection);
  redirect(`${LISTS[collection]}?updated=${encodeURIComponent(current.slug)}`);
}

export async function createNews(previous, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, TEXT_REQUIRED, errors);
  if (Object.keys(errors).length) return { errors };

  return save("news", values.slug, values.image, (image) => ({
    slug: values.slug,
    image,
    author: values.author,
    date: values.date,
    de: postLanguage(formData, "de"),
    en: postLanguage(formData, "en"),
  }));
}

/** An existing news post. Form as createNews; the slug names the post and stays. */
export async function updateNews(previous, formData) {
  await requireAdmin();
  const current = await getItem("news", text(formData, "slug"));
  if (!current) redirect(LISTS.news);
  const { values, errors } = readCommon(formData, current);
  required(formData, TEXT_REQUIRED, errors);
  if (Object.keys(errors).length) return { errors };

  return update("news", current, values.image, (image) => ({
    slug: current.slug,
    image,
    author: values.author,
    date: values.date,
    de: postLanguage(formData, "de"),
    en: postLanguage(formData, "en"),
  }));
}

async function createOpening(collection, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, TEXT_REQUIRED, errors);
  const fields = readJob(formData, errors);
  if (Object.keys(errors).length) return { errors };

  return save(collection, values.slug, values.image, (image) => ({ slug: values.slug, image, author: values.author, date: values.date, ...fields }));
}

/* An existing one. Form as createOpening; the slug names it and stays. */
async function updateOpening(collection, formData) {
  await requireAdmin();
  const current = await getItem(collection, text(formData, "slug"));
  if (!current) redirect(LISTS[collection]);
  const { values, errors } = readCommon(formData, current);
  required(formData, TEXT_REQUIRED, errors);
  const fields = readJob(formData, errors);
  if (Object.keys(errors).length) return { errors };

  // the job's own company, address and (when the name is unchanged) English name stay
  const old = current.contact;
  const contact = fields.contact && old
    ? { ...fields.contact, company: old.company, street: old.street, city: old.city, ...(fields.contact.name.de === old.name?.de ? { name: old.name } : {}) }
    : fields.contact;
  return update(collection, current, values.image, (image) => ({
    slug: current.slug,
    image,
    author: values.author,
    date: values.date,
    ...fields,
    ...(contact ? { contact } : {}),
  }));
}

export async function createJob(previous, formData) {
  return createOpening("jobs", formData);
}

export async function updateJob(previous, formData) {
  return updateOpening("jobs", formData);
}

export async function createInternship(previous, formData) {
  return createOpening("internships", formData);
}

export async function updateInternship(previous, formData) {
  return updateOpening("internships", formData);
}

/**
 * Saves one of the care service posts. They are fixed (CARE_POSTS): the
 * address stays, only the image and the text change. Without a new image the
 * current one stays. Form: slug, image (optional), de_/en_ title, excerpt, lead, body
 */
export async function updateCare(previous, formData) {
  await requireAdmin();
  const slug = text(formData, "slug");
  if (!CARE_POSTS.some((post) => post.slug === slug)) redirect(LISTS.care);

  const errors = {};
  required(formData, TEXT_REQUIRED, errors);
  const { image, error } = readImage(formData, false);
  if (error) errors.image = error;
  if (Object.keys(errors).length) return { errors };

  const current = (await getItem("care", slug)) || seedCarePosts.find((post) => post.slug === slug);
  return update("care", current, image, (url) => ({ slug, image: url, de: postLanguage(formData, "de"), en: postLanguage(formData, "en") }));
}
