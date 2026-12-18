import "server-only";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import { DEFAULT_SETTINGS } from "@/config/settings";

/**
 * Tiny file store for the news posts, jobs and care service posts edited in /admin.
 *
 *   data/news.json, data/jobs.json   the items (both languages in one item)
 *   data/care.json                   the care service posts (fixed: edited, never added or removed)
 *   data/settings.json               the website's switches (config/settings.js)
 *   data/uploads/                    images uploaded in /admin, served at /media/<file>
 *
 * The folder is DATA_DIR (default: "data" in the project). It is not in git and
 * must survive deploys: on a server, point DATA_DIR to a folder outside the
 * build (or a mounted volume). Serverless hosts without a writable disk need a
 * database / file storage instead; only this file has to change.
 *
 * On first use a missing file is filled with the seed items from content/
 * (the Figma mockups, marked mock: true).
 */

export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const file = (name) => path.join(DATA_DIR, `${name}.json`);

/* seed items per collection (imported when needed: content/ imports this file) */
const seeds = {
  news: async () => (await import("@/content/news")).seedPosts,
  jobs: async () => (await import("@/content/job-listings")).seedJobs,
  internships: async () => (await import("@/content/job-listings")).seedInternships,
  care: async () => (await import("@/content/care-posts")).seedCarePosts,
};

async function readCollection(name) {
  if (!seeds[name]) throw new Error(`Unknown collection "${name}"`);
  try {
    return JSON.parse(await readFile(file(name), "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return seeds[name]();
  }
}

/* write to a temp file first, so a crash never leaves half a file */
async function writeCollection(name, items) {
  await mkdir(DATA_DIR, { recursive: true });
  const tmp = `${file(name)}.${randomUUID()}.tmp`;
  await writeFile(tmp, JSON.stringify(items, null, 2));
  await rename(tmp, file(name));
}

/* newest first; items with the same date keep their order */
const byDate = (items) => items.map((item, i) => [item, i]).sort((a, b) => b[0].date.localeCompare(a[0].date) || a[1] - b[1]).map(([item]) => item);

/** All items of a collection ("news" / "jobs" newest first, "care" as stored). Cached until /admin changes them. */
export async function getCollection(name) {
  "use cache";
  cacheTag(name);
  cacheLife("max");
  const items = await readCollection(name);
  return items.every((item) => item.date) ? byDate(items) : items;
}

async function readSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(await readFile(file("settings"), "utf8")) };
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return DEFAULT_SETTINGS;
  }
}

/** The website's switches (config/settings.js). Cached until /admin changes them. */
export async function getSettings() {
  "use cache";
  cacheTag("settings");
  cacheLife("max");
  return readSettings();
}

export async function saveSettings(values) {
  await writeCollection("settings", { ...(await readSettings()), ...values });
}

/** One item as stored now (not cached), or null. */
export async function getItem(name, slug) {
  return (await readCollection(name)).find((item) => item.slug === slug) || null;
}

export async function hasItem(name, slug) {
  return (await readCollection(name)).some((item) => item.slug === slug);
}

export async function addItem(name, item) {
  const items = await readCollection(name);
  if (items.some((existing) => existing.slug === item.slug)) throw new Error("slug-taken");
  await writeCollection(name, [item, ...items]);
}

/**
 * Replaces an item (same slug, same place), or adds it at the end when it is
 * missing. A previously uploaded image the new version no longer uses is deleted.
 */
export async function replaceItem(name, slug, next) {
  const items = await readCollection(name);
  const index = items.findIndex((existing) => existing.slug === slug);
  const old = items[index];
  await writeCollection(name, index === -1 ? [...items, next] : items.map((item, i) => (i === index ? next : item)));
  if (old?.image?.startsWith("/media/") && old.image !== next.image) {
    await unlink(path.join(UPLOAD_DIR, path.basename(old.image))).catch(() => {});
  }
}

/** Removes the item and its uploaded image (images from public/ are left alone). */
export async function removeItem(name, slug) {
  const items = await readCollection(name);
  const item = items.find((existing) => existing.slug === slug);
  if (!item) return;
  await writeCollection(
    name,
    items.filter((existing) => existing.slug !== slug)
  );
  if (item.image?.startsWith("/media/")) {
    await unlink(path.join(UPLOAD_DIR, path.basename(item.image))).catch(() => {});
  }
}

/** Removes every Figma mockup (mock: true) from a collection. Returns how many went. */
export async function removeMockups(name) {
  const items = await readCollection(name);
  const keep = items.filter((item) => !item.mock);
  if (keep.length === items.length) return 0;
  await writeCollection(name, keep);
  return items.length - keep.length;
}

const IMAGE_TYPES ={ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
export const IMAGE_EXTENSIONS = Object.values(IMAGE_TYPES);

/** Saves an uploaded image (File from a form) and returns its public URL. */
export async function saveUpload(upload, slug) {
  const ext = IMAGE_TYPES[upload.type];
  if (!ext) throw new Error("image-type");
  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${slug}-${Date.now()}.${ext}`;
  await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await upload.arrayBuffer()));
  return `/media/${name}`;
}
