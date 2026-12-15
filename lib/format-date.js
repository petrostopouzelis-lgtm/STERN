/** "2025-09-22" -> "September 22, 2025" / "22. September 2025" */
export function formatDate(iso, lang) {
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
