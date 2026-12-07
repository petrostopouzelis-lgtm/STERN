"use client";

import { useEffect } from "react";

const isLocal = (hostname) => hostname === "localhost" || hostname.endsWith(".localhost");

/**
 * Local testing only. Until the real domains are set, the links between the
 * three sites point to http://<company>.localhost:3000 (siteUrlFor in
 * lib/seo.js; the pages are prerendered, so the port is fixed at build time).
 * When the site runs on another port (the production build on 3100), this moves
 * those links to the port in use, just before they are followed or hovered.
 * On a real domain it does nothing.
 */
export default function LocalSiteLinks() {
  useEffect(() => {
    if (!isLocal(location.hostname)) return;
    const fix = (event) => {
      const a = event.target.closest?.("a[href^='http']");
      if (!a) return;
      const url = new URL(a.href);
      if (isLocal(url.hostname) && url.port !== location.port) {
        url.port = location.port;
        a.href = url.href;
      }
    };
    const events = ["pointerover", "focusin", "pointerdown"];
    events.forEach((e) => document.addEventListener(e, fix, true));
    return () => events.forEach((e) => document.removeEventListener(e, fix, true));
  }, []);
  return null;
}
