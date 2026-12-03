"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { brands, defaultBrandId } from "@/config/brands";
import { checkLogin, endSession, requireAdmin, startSession } from "@/lib/admin-auth";
import { addItem, hasItem, removeItem, saveUpload } from "@/lib/store";

/* Server Actions for /admin. Every action except login checks the session itself. */

/* Publishes a change: fresh data for the tag, and every site page (lists, posts,
   sidebars) rebuilt on its next visit instead of serving one old copy first. */
function publish(collection) {
  updateTag(collection);
  revalidatePath("/[lang]", "layout");
  revalidatePath("/sitemap.xml");
}

const MAX_IMAGE = 8 * 1024 * 1024; // 8 MB (next.config.mjs allows 10 MB per request)

export async function login(previous, formData) {
  const ok = checkLogin(String(formData.get("username") ?? ""), String(formData.get("password") ?? ""));
  if (!ok) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // slows down guessing
    return { error: "Benutzername oder Passwort falsch. / Wrong username or password." };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function deleteNews(formData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  await removeItem("news", slug);
  publish("news");
}

export async function deleteJob(formData) {
  await requireAdmin();
  const slug = String(formData.get("slug"));
  await removeItem("jobs", slug);
  publish("jobs");
}

/* ---------- reading the form ---------- */

const text = (formData, name) => String(formData.get(name) ?? "").trim();
const lines = (value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
const paragraphs = (value) => value.split(/\r?\n\s*\r?\n/).map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim()).filter(Boolean);

/* "Neues Pflege-Angebot für Familien" -> "neues-pflege-angebot-fuer-familien" */
function slugify(value) {
  return value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Fields both forms share: slug, date, author, image. Returns { values, errors }. */
function readCommon(formData) {
  const errors = {};
  const date = text(formData, "date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.date = "Datum fehlt / Date missing";

  const slug = slugify(text(formData, "slug") || text(formData, "en_title") || text(formData, "de_title"));
  if (!slug) errors.slug = "Adresse fehlt / URL missing";

  const image = formData.get("image");
  if (!image || typeof image === "string" || image.size === 0) errors.image = "Bild fehlt / Image missing";
  else if (image.size > MAX_IMAGE) errors.image = "Bild ist größer als 8 MB / Image is larger than 8 MB";
  else if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(image.type)) errors.image = "Nur JPG, PNG, WebP oder AVIF / JPG, PNG, WebP or AVIF only";

  return { values: { slug, date, author: text(formData, "author"), image }, errors };
}

/* Form state after an error: the messages plus what was typed (React empties the
   form after an action, so the fields are filled again from these values). The
   image has to be chosen again. */
function fail(errors, formData) {
  const values = {};
  for (const [key, value] of formData) if (typeof value === "string" && !key.startsWith("$")) values[key] = value;
  return { errors, values };
}

function required(formData, names, errors) {
  for (const name of names) if (!text(formData, name)) errors[name] = "Pflichtfeld / Required";
}

/* Saves the item; returns form state for the page (errors) or redirects to /admin. */
async function save(collection, slug, image, formData, build) {
  const taken = fail({ slug: "Diese Adresse gibt es schon / This URL already exists" }, formData);
  if (await hasItem(collection, slug)) return taken;
  try {
    const url = await saveUpload(image, slug);
    await addItem(collection, build(url));
  } catch (error) {
    if (error.message === "slug-taken") return taken;
    throw error;
  }
  publish(collection);
  redirect(`/admin?saved=${collection}`);
}

export async function createNews(previous, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, ["de_title", "de_excerpt", "en_title", "en_excerpt"], errors);
  if (Object.keys(errors).length) return fail(errors, formData);

  const language = (l) => {
    const lead = text(formData, `${l}_lead`);
    const body = paragraphs(text(formData, `${l}_body`)).join("\n\n");
    return {
      title: text(formData, `${l}_title`),
      excerpt: text(formData, `${l}_excerpt`),
      ...(lead ? { lead } : {}),
      ...(body ? { body } : {}),
    };
  };

  return save("news", values.slug, values.image, formData, (image) => ({
    slug: values.slug,
    image,
    author: values.author,
    date: values.date,
    de: language("de"),
    en: language("en"),
  }));
}

export async function createJob(previous, formData) {
  await requireAdmin();
  const { values, errors } = readCommon(formData);
  required(formData, ["de_title", "de_excerpt", "en_title", "en_excerpt"], errors);
  if (Object.keys(errors).length) return fail(errors, formData);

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
  const email = text(formData, "contact_email");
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

  return save("jobs", values.slug, values.image, formData, (image) => ({
    slug: values.slug,
    image,
    author: values.author,
    date: values.date,
    ...(contact ? { contact } : {}),
    de: language("de"),
    en: language("en"),
  }));
}
