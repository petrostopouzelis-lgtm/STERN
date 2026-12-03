"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

/* Phone and tablet: a 48px bar with the menu button; the sidebar opens as a
   full-screen sheet and closes on navigation or Escape. */
export default function MobileNav({ title, labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // close the sheet after a navigation
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.documentElement.toggleAttribute("data-nav-open", open);
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="ad-mobilebar">
      <button type="button" className="ad-iconbutton" aria-expanded={open} aria-controls="ad-sidebar" onClick={() => setOpen((value) => !value)}>
        <Icon name={open ? "close" : "menu"} size={20} />
        <span className="ad-sr">{open ? labels.close : labels.menu}</span>
      </button>
      <span className="ad-mobilebar-title">{title}</span>
    </div>
  );
}
