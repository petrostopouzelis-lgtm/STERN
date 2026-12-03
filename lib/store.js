import "server-only";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";

/**
 * Tiny file store for the news posts and jobs edited in /admin.
 *
 *   data/news.json, data/jobs.json   the items (both languages in one item)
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
  jobs: async () => (await import("@/content/careers")).seedJobs,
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

/** All items of a collection ("news" / "jobs"), newest first. Cached until /admin changes them. */
export async function getCollection(name) {
  "use cache";
  cacheTag(name);
  cacheLife("max");
  return byDate(await readCollection(name));
}

export async function hasItem(name, slug) {
  return (await readCollection(name)).some((item) => item.slug === slug);
}

export async function addItem(name, item) {
  const items = await readCollection(name);
  if (items.some((existing) => existing.slug === item.slug)) throw new Error("slug-taken");
  await writeCollection(name, [item, ...items]);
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
