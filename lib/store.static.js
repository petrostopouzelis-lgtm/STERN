import "server-only";
import { DEFAULT_SETTINGS } from "@/config/settings";

/**
 * Stands in for lib/store.js in the static build (next.config.mjs). News and
 * jobs live in the host's MySQL database, so nothing is known about them while
 * building: the pages load them from /api/content.php in the browser. The care
 * services start from their seed text, so the Services page has its content
 * without JavaScript too.
 */
export async function getCollection(name) {
  return name === "care" ? (await import("@/content/care-posts")).seedCarePosts : [];
}

/** The start values; the pages follow the host's switches once /api/content.php has answered. */
export async function getSettings() {
  return DEFAULT_SETTINGS;
}
