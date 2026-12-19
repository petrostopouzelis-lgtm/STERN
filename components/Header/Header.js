"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/Link/Link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo/Logo";
import Icon from "@/components/Icon/Icon";
import SearchField from "@/components/SearchField/SearchField";
import NavMenu from "./NavMenu";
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
 * An item with `children` opens a list of links instead (Resources, see NavMenu.js).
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

  // Scroll-linked header and top bar. Both are sticky and scroll away with the
  // page. Scrolling up brings back only the header; the green bar follows after
  // BAR_DELAY more pixels of scrolling up. At the top of the page both are in
  // place (sticky never moves them above their spot in the page).
  useEffect(() => {
    const BAR_DELAY = 200;
    const header = ref.current;
    const bar = document.querySelector("[data-top-bar]");
    if (!header || !bar) return;

    let barHeight = bar.offsetHeight;
    let headerHeight = header.offsetHeight;
    let barShown = barHeight; // px of the bar on screen
    let headerShown = headerHeight; // px of the header on screen
    let delay = BAR_DELAY; // px scrolled up since the header was fully back
    let lastY = currentY();

    function currentY() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0)); // ignore overscroll bounce
    }

    function apply() {
      // near the top of the page they show in their place anyway
      barShown = Math.min(barHeight, Math.max(barShown, barHeight - lastY));
      headerShown = Math.min(headerHeight, Math.max(headerShown, barHeight + headerHeight - lastY, keepShown.current ? headerHeight : 0));
      if (barShown > 0) {
        headerShown = headerHeight;
        delay = BAR_DELAY;
      }
      bar.style.top = `${barShown - barHeight}px`;
      header.style.top = `${barShown + headerShown - headerHeight}px`;
    }

    function update() {
      const y = currentY();
      let d = y - lastY;
      lastY = y;
      if (d > 0) {
        // down: the bar leaves first, then the header, both with the page
        const fromBar = Math.min(barShown, d);
        barShown -= fromBar;
        headerShown = Math.max(0, headerShown - (d - fromBar));
        if (barShown === 0) delay = 0;
      } else if (d < 0) {
        // up: the header comes back first, then (after BAR_DELAY) the bar
        d = -d;
        const toHeader = Math.min(headerHeight - headerShown, d);
        headerShown += toHeader;
        d -= toHeader;
        const toDelay = Math.min(BAR_DELAY - delay, d);
        delay += toDelay;
        d -= toDelay;
        barShown = Math.min(barHeight, barShown + d);
      }
      apply();
    }

    // keyboard users tabbing into the header see it
    function reveal() {
      headerShown = headerHeight;
      apply();
    }

    // heights change with the window width, the text-size setting and the
    // header's own search bar / menu panel
    const observer = new ResizeObserver(() => {
      const barFull = barShown === barHeight;
      const headerFull = headerShown === headerHeight;
      barHeight = bar.offsetHeight;
      headerHeight = header.offsetHeight;
      barShown = barFull ? barHeight : Math.min(barShown, barHeight);
      headerShown = headerFull ? headerHeight : Math.min(headerShown, headerHeight);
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
              <li key={item.label}>
                {item.children ? (
                  <NavMenu item={item} isActive={isActive} />
                ) : (
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    data-label={item.label}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )}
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
                <li key={item.label}>
                  {item.children ? (
                    <NavMenu item={item} isActive={isActive} inline />
                  ) : (
                    <Link
                      href={item.href}
                      className={styles.mobileLink}
                      aria-current={isActive(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
