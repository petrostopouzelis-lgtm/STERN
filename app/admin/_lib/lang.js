import "server-only";
import { cookies } from "next/headers";
import { ADMIN_LANGS, dictionaries } from "./dictionary";

export const LANG_COOKIE = "stern_admin_lang"; // also set in ../actions.js

/** The admin's own language (German unless switched), and its text. */
export async function getAdminText() {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  const lang = ADMIN_LANGS.includes(value) ? value : "de";
  return { lang, t: dictionaries[lang] };
}

/** "22.09.2025" / "22 Sep 2025" */
export function shortDate(iso, lang) {
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "de-DE", {
    day: "2-digit",
    month: lang === "en" ? "short" : "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
