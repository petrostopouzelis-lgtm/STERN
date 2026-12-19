"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "@/components/Link/Link";
import { href as routeHref } from "@/lib/routes";
import styles from "./SearchField.module.css";

function buildSearchItems(lang) {
  const isEn = lang === "en";
  const entries = [
    { key: "home", de: "Startseite", en: "Home", kw: "stern start home" },
    { key: "about", de: "Über uns", en: "About us", kw: "ueber uns team pflege" },
    { key: "mission", de: "Leitbild & Mission", en: "Mission", kw: "mission leitbild werte" },
    { key: "services", de: "Leistungen", en: "Services", kw: "leistungen pflege dienstleistungen" },
    { key: "careForMyself", de: "Pflege für mich", en: "Care for myself", kw: "pflege selbsthilfe" },
    { key: "careForLovedOne", de: "Pflege für Angehörige", en: "Care for a loved one", kw: "angehoerige familie" },
    { key: "locations", de: "Standorte", en: "Locations", kw: "standorte frankfurt offenbach rodgau" },
    { key: "news", de: "Aktuelles", en: "News", kw: "aktuelles neuigkeiten news" },
    { key: "resources", de: "Formulare und Downloads", en: "Forms and downloads", kw: "ressourcen resources pdf antrag application abtretungserklaerung abtretungserklärung entlastungsbetrag relief allowance wohnumfeldverbesserung wohnumfeldverbessernde maßnahmen home adaptation verhinderungspflege respite beratungsprotokoll 37 sgb" },
    { key: "contact", de: "Kontakt", en: "Contact", kw: "kontakt anfahrt telefon" },
    { key: "careers", de: "Karriere", en: "Careers", kw: "karriere jobs stellenangebote ausbildung internship training" },
    { key: "careReceiverRights", de: "Rechte Pflegebedürftige", en: "Care receiver rights", kw: "rechte pflegebeduerftige" },
    { key: "careTakerRights", de: "Rechte Pflegepersonen", en: "Care taker rights", kw: "rechte pflegepersonen" },
    { key: "privacy", de: "Datenschutz", en: "Privacy policy", kw: "datenschutz privacy" },
    { key: "cookies", de: "Cookie-Richtlinie", en: "Cookie policy", kw: "cookie richtlinie cookies" },
    { key: "legalNotice", de: "Impressum", en: "Legal notice", kw: "impressum legal" },
    { key: "accessibility", de: "Barrierefreiheit", en: "Accessibility statement", kw: "barrierefreiheit accessibility" },
    { key: "feedback", de: "Feedback", en: "Feedback", kw: "feedback rueckmeldung" },
    { key: "sitemap", de: "Sitemap", en: "Sitemap", kw: "sitemap uebersicht" },
  ];

  return entries.map((item) => ({
    title: isEn ? item.en : item.de,
    url: routeHref(item.key, lang),
    searchText: `${item.de} ${item.en} ${item.kw}`.toLowerCase(),
  }));
}

/**
 * Search input with live client-side filtering across site pages.
 */
export default function SearchField({ label, placeholder, action, autoFocus = false }) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dismissedForPath, setDismissedForPath] = useState(null);

  const lang = pathname?.startsWith("/en") || pathname?.includes("/en/") ? "en" : "de";
  const items = useMemo(() => buildSearchItems(lang), [lang]);

  const trimmed = query.trim().toLowerCase();
  const showDropdown = trimmed.length >= 2 && dismissedForPath !== pathname;

  const matches = useMemo(() => {
    if (!showDropdown) return [];
    const terms = trimmed.split(/\s+/).filter(Boolean);
    return items.filter((item) => terms.every((t) => item.searchText.includes(t)));
  }, [items, showDropdown, trimmed]);

  function handleSubmit(e) {
    if (action) return;
    e.preventDefault();
    if (matches.length > 0) {
      setDismissedForPath(pathname);
      router.push(matches[0].url);
    }
  }

  return (
    <form
      role="search"
      className={styles.form}
      action={action}
      onSubmit={handleSubmit}
    >
      <label className="visually-hidden" htmlFor="site-search-input">
        {label}
      </label>
      <input
        id="site-search-input"
        type="search"
        name="q"
        value={query}
        onChange={(e) => {
          setDismissedForPath(null);
          setQuery(e.target.value);
        }}
        className={styles.input}
        placeholder={placeholder}
        autoFocus={autoFocus}
        autoComplete="off"
      />

      {showDropdown && (
        <div className={styles.results} role="region" aria-label={label}>
          {matches.length > 0 ? (
            matches.map((match) => (
              <Link
                key={match.url}
                href={match.url}
                className={styles.resultLink}
                onClick={() => setDismissedForPath(pathname)}
              >
                {match.title}
              </Link>
            ))
          ) : (
            <div className={styles.empty}>
              {lang === "en" ? "No matching pages found." : "Keine passenden Seiten gefunden."}
            </div>
          )}
        </div>
      )}
    </form>
  );
}