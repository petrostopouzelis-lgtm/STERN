"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon/Icon";
import Link from "@/components/Link/Link";
import styles from "./Header.module.css";

/**
 * A menu item that opens a list: Resources, with the news and the forms. Not in
 * Figma; looks and behaves like the top bar's language dropdown. In the mobile
 * menu (inline) the list opens inside the panel instead of over the page.
 *
 *   item: { label, children: [{ label, href, note?, external? }] }
 *     external: the words "opens in a new tab", for links to other sites
 *   isActive(href): whether the visitor is on that page
 */
export default function NavMenu({ item, isActive, inline = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = inline ? "resources-menu-mobile" : "resources-menu";
  const active = item.children.some((child) => !child.external && isActive(child.href));

  useEffect(() => {
    if (!open || inline) return;
    const close = () => setOpen(false);
    const onPointer = (e) => !ref.current?.contains(e.target) && close();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (ref.current?.contains(document.activeElement)) ref.current.querySelector("button").focus();
      close();
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, { passive: true }); // the header scrolls away with the page
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close);
    };
  }, [open, inline]);

  return (
    <div
      ref={ref}
      className={inline ? styles.mobileMenu : styles.menu}
      onBlur={(e) => {
        // tabbing out of the list closes it
        if (!inline && e.relatedTarget && !ref.current.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={`${styles.menuTrigger} ${active ? styles.menuActive : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={inline ? styles.mobileLink : styles.navLink} data-label={item.label}>
          {item.label}
        </span>
        <Icon name="caret-white" color="current" size={16} className={`${styles.caret} ${open ? styles.caretOpen : ""}`} />
      </button>

      {open && (
        <ul id={id} className={inline ? styles.mobileSublist : styles.menuPanel}>
          {item.children.map((child, i) => (
            <li key={child.href} className={child.external && !item.children[i - 1]?.external ? styles.externalFirst : undefined}>
              {child.external ? (
                <a href={child.href} target="_blank" rel="noopener noreferrer" className={styles.menuLink}>
                  {child.label}
                  <span className={styles.menuNote}>
                    {child.note}
                    <span className="visually-hidden"> ({child.external})</span>
                  </span>
                </a>
              ) : (
                <Link href={child.href} className={styles.menuLink} aria-current={isActive(child.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  {child.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
