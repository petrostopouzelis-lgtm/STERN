"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon/Icon";
import { switchLanguagePath } from "@/lib/routes";
import styles from "./TopBar.module.css";

/** Language dropdown in the top bar (Figma "language dropdown"). */
export default function LanguageSwitcher({ lang, languages, label, compact = false }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    // the bar slides under the header on scroll, so the menu closes
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <div className={styles.dropdown} ref={ref}>
      <button
        type="button"
        className={`${styles.trigger} ${styles.language} ${compact ? styles.triggerCompact : ""}`}
        aria-expanded={open}
        aria-controls="language-panel"
        aria-label={`${label}: ${languages[lang]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="language-white" color="white" />
        <span>{languages[lang]}</span>
        <Icon name="caret-white" color="white" className={open ? styles.caretUp : styles.caretDown} />
      </button>

      {open && (
        <ul id="language-panel" className={`${styles.panel} ${styles.languagePanel}`}>
          {Object.entries(languages).map(([code, name]) => (
            <li key={code}>
              <a
                href={switchLanguagePath(pathname, code)}
                hrefLang={code}
                lang={code}
                aria-current={code === lang ? "true" : undefined}
                className={styles.languageOption}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
