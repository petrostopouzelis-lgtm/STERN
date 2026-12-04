"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { brands, defaultBrandId } from "@/config/brands";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/admin-auth";
import { slugify } from "@/lib/slug";
import { addItem, getItem, hasItem, removeItem, removeMockups, replaceItem, saveUpload } from "@/lib/store";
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
  revalidatePath("/[lang]", "layout");
  revalidatePath("/sitemap.xml");
}

const MAX_IMAGE = 8 * 1024 * 1024; // 8 MB (next.config.mjs allows 10 MB per request)
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const LISTS = { news: "/admin/news", jobs: "/admin/careers" };

/* only admin pages as targets after an action */
const adminPath = (value, fallback) => (typeof value === "string" && /^\/admin(\/[a-z-]+)*$/.test(value) ? value : fallback);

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

/** One news post or job. Form: collection ("news" | "jobs"), slug, title, back */
export async function deleteItem(formData) {
  await requireAdmin();
  const collection = String(formData.get("collection"));
  if (!LISTS[collection]) return;
  await removeItem(collection, String(formData.get("slug")));
  publish(collection);
  const back = adminPath(formData.get("back"), LISTS[collection]);
  redirect(`${back}?deleted=${encodeURIComponent(String(formData.get("title") ?? "").slice(0, 120))}`);
}

/** Every Figma mockup, news and jobs (the six care posts are fixed: edited, never deleted). */
export async function deleteMockups(formData) {
  await requireAdmin();
  const removed = (await removeMockups("news")) + (await removeMockups("jobs"));
  publish("news");
  publish("jobs");
  redirect(`${adminPath(formData.get("back"), "/admin")}?deletedMocks=${removed}`);
}

/* ---------- reading the form ---------- */

const text = (formData, name) => String(formData.get(name) ?? "").trim();
const lines = (value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
const paragraphs = (value) => value.split(/\r?\n\s*\r?\n/).map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim()).filter(Boolean);

/** Fields both forms share: slug, date, author, image. Returns { values, errors }. */
function readCommon(formData) {
  const errors = {};
  const date = text(formData, "date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "date";

  const slug = slugify(text(formData, "slug") || text(formData, "en_title") || text(formData, "de_title"));
  if (!slug) errors.slug = "slug";

  const image = formData.get("image");
  if (!image || typeof image === "string" || image.size === 0) errors.image = "imageMissing";
  else if (image.size > MAX_IMAGE) errors.image = "imageSize";
  else if (!IMAGE_TYPES.includes(image.type)) errors.image = "imageType";

  return { values: { slug, date, author: text(formData, "author"), image }, errors };
}

/* one language of a news or care post: title, excerpt, optional lead and body */
function postLanguage(formData, l) {
  const lead = text(formData, `${l}_lead`);
  const body = paragraphs(text(formData, `${l}_body`)).join("\n\n");
  return {
    title: text(formData, `${l}_title`),
    excerpt: text(formData, `${l}_excerpt`),
    ...(lead ? { lead } : {}),
    ...(body ? { body } : {}),
  };
}

function required(formData, names, errors) {
  for (const name of names) if (!text(formData, name)) errors[name] = "required";
}

/* Saves the item; returns form errors for the page, or redirects to the list. */
async function save(collection, slug, image, build) {
  const taken = { errors: { slug: "slugTaken" } };
  if (await hasItem(collection, slug)) return taken;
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

export async function createNews(previous, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, ["de_title", "de_excerpt", "en_title", "en_excerpt"], errors);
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

export async function createJob(previous, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, ["de_title", "de_excerpt", "en_title", "en_excerpt"], errors);
  const email = text(formData, "contact_email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.contact_email = "email";
  if (Object.keys(errors).length) return { errors };

  const language = (l) => {
    const intro = paragraphs(text(formData, `${l}_intro`));
    const sections = [1, 2]
      .map((n) => ({ title: text(formData, `${l}_s${n}_title`), items: lines(text(formData, `${l}_s${n}_items`)) }))
      .filter((section) => section.items.length);
    return {
      title: text(formData, `${l}_title`),
      excerpt: text(formData, `${l}_excerpt`),
      ...(intro.length || sections.length ? { body: { intro, sections } } : {}),
    };
  };

  // contact person: name, phone and email from the form, address from the brand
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

  return save("jobs", values.slug, values.image, (image) => ({
    slug: values.slug,
    image,
    author: values.author,
    date: values.date,
    ...(contact ? { contact } : {}),
    de: language("de"),
    en: language("en"),
  }));
}

/**
 * Saves one of the six care service posts. They are fixed (CARE_POSTS): the
 * address stays, only the image and the text change. Without a new image the
 * current one stays. Form: slug, image (optional), de_/en_ title, excerpt, lead, body
 */
export async function updateCare(previous, formData) {
  await requireAdmin();
  const slug = text(formData, "slug");
  if (!CARE_POSTS.some((post) => post.slug === slug)) redirect("/admin/care");

  const errors = {};
  required(formData, ["de_title", "de_excerpt", "en_title", "en_excerpt"], errors);
  const upload = formData.get("image");
  const hasUpload = upload && typeof upload !== "string" && upload.size > 0;
  if (hasUpload && upload.size > MAX_IMAGE) errors.image = "imageSize";
  else if (hasUpload && !IMAGE_TYPES.includes(upload.type)) errors.image = "imageType";
  if (Object.keys(errors).length) return { errors };

  const current = (await getItem("care", slug)) || seedCarePosts.find((post) => post.slug === slug);
  const image = hasUpload ? await saveUpload(upload, slug) : current.image;
  await replaceItem("care", slug, { slug, image, de: postLanguage(formData, "de"), en: postLanguage(formData, "en") });
  publish("care");
  redirect(`/admin/care?saved=${encodeURIComponent(slug)}`);
}
