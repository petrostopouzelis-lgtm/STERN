"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo/Logo";
import Icon from "@/components/Icon/Icon";
import SearchField from "@/components/SearchField/SearchField";
import styles from "./Header.module.css";

/**
 * Site header (Figma "PC Header" and "mobile Header").
 *
 * Desktop (>= 1100px): full logo, menu items, search icon. The search icon
 *   opens a search field under the header (Figma "search", type=bar).
 * Tablet / mobile: monogram + menu button. The menu opens a panel with the
 *   search icon and menu items; the search icon swaps the panel to a search
 *   field (Figma "mobile Header" state2 / state3).
 *
 * Search has no results page yet: the form submits nowhere until a search
 * backend exists (see README).
 */
export default function Header({ items, homeHref, labels }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const ref = useRef(null);

  // close everything when the page changes
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  // While the menu or search is open the header stays on screen.
  const keepShown = useRef(false);
  useEffect(() => {
    keepShown.current = menuOpen || searchOpen;
  }, [menuOpen, searchOpen]);

  // Scroll-linked header and top bar ("headroom"). Both are sticky; `shown` is
  // how much of the two is on screen (0 .. bar + header height). Scrolling down
  // moves them away with the page; any scroll up brings the header back first,
  // then the green bar above it. At the top of the page both are in place.
  useEffect(() => {
    const header = ref.current;
    const bar = document.querySelector("[data-top-bar]");
    if (!header || !bar) return;

    let barHeight = bar.offsetHeight;
    let headerHeight = header.offsetHeight;
    let shown = barHeight + headerHeight;
    let lastY = currentY();

    function currentY() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0)); // ignore overscroll bounce
    }

    function apply() {
      const total = barHeight + headerHeight;
      // never further up than their place in the page (no gap at the top)
      shown = Math.min(total, Math.max(shown, total - lastY, keepShown.current ? headerHeight : 0, 0));
      bar.style.top = `${shown - total}px`;
      header.style.top = `${shown - headerHeight}px`;
    }

    function update() {
      const y = currentY();
      shown -= y - lastY;
      lastY = y;
      apply();
    }

    // keyboard users tabbing into the header see it
    function reveal() {
      shown = Math.max(shown, headerHeight);
      apply();
    }

    // heights change with the window width, the text-size setting and the
    // header's own search bar / menu panel
    const observer = new ResizeObserver(() => {
      const atRest = shown === barHeight + headerHeight;
      barHeight = bar.offsetHeight;
      headerHeight = header.offsetHeight;
      if (atRest) shown = barHeight + headerHeight;
      apply();
    });
    observer.observe(bar);
    observer.observe(header);

    update();
    window.addEventListener("scroll", update, { passive: true });
    header.addEventListener("focusin", reveal);
    return () => {
      window.removeEventListener("scroll", update);
      header.removeEventListener("focusin", reveal);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen, searchOpen]);

  const isActive = (href) => (href === homeHref ? pathname === href : pathname?.startsWith(href));

  return (
    <header className={styles.header} ref={ref}>
      <div className={`container ${styles.inner}`}>
        <Link href={homeHref} className={styles.logoLink} aria-label={labels.home}>
          <Logo width={213} priority className={styles.logoFull} />
          <Logo variant="monogram" width={45} className={styles.logoMonogram} />
        </Link>

        {/* Desktop menu */}
        <nav className={styles.nav} aria-label={labels.mainNavigation}>
          <ul className={styles.navList}>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.navLink}
                  data-label={item.label}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={`${styles.iconButton} ${styles.searchButton}`}
          aria-label={labels.search}
          aria-expanded={searchOpen}
          aria-controls="site-search"
          onClick={() => setSearchOpen((v) => !v)}
        >
          <Icon name="search" />
        </button>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          className={`${styles.iconButton} ${styles.menuButton}`}
          aria-label={menuOpen || searchOpen ? labels.closeMenu : labels.openMenu}
          aria-expanded={menuOpen || searchOpen}
          aria-controls="mobile-menu"
          onClick={() => {
            if (searchOpen) setSearchOpen(false);
            else setMenuOpen((v) => !v);
          }}
        >
          <Icon name="menu" />
        </button>
      </div>

      {/* Desktop search bar */}
      {searchOpen && (
        <div id="site-search" className={styles.searchBar}>
          <div className="container">
            <SearchField label={labels.search} placeholder={labels.searchPlaceholder} autoFocus />
          </div>
        </div>
      )}

      {/* Mobile menu panel */}
      {menuOpen && (
        <div id="mobile-menu" className={styles.mobilePanel}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={labels.search}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
          >
            <Icon name="search" />
          </button>
          <nav aria-label={labels.mainNavigation}>
            <ul className={styles.mobileList}>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.mobileLink}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
