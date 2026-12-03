import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import de from "./de";
import en from "./en";

const dictionaries = { de, en };

/** Interface text for a language. Server-side only (keeps text out of the JS bundle). */
export function getDictionary(lang) {
  if (!hasLocale(lang)) notFound();
  return dictionaries[lang];
}
