"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon/Icon";
import Toggle from "@/components/Toggle/Toggle";
import Slider from "@/components/Slider/Slider";
import { A11Y_STORAGE_KEY } from "@/lib/a11y";
import styles from "./TopBar.module.css";

/*
 * Accessibility menu (Figma "Accssibility Dropdown").
 * Settings are saved in localStorage and applied to <html>:
 *   data-contrast="high"   -> styles/tokens.css
 *   data-motion="off"      -> styles/tokens.css
 *   font-size: 100%..150%  -> every rem-based size scales
 * A tiny script in app/[lang]/layout.js applies saved settings before the
 * first paint, so the page doesn't flash.
 */

const DEFAULTS = { contrast: false, animations: true, textSize: 100 };

function apply(settings) {
  const root = document.documentElement;
  if (settings.contrast) root.dataset.contrast = "high";
  else delete root.dataset.contrast;
  if (settings.animations) delete root.dataset.motion;
  else root.dataset.motion = "off";
  root.style.fontSize = settings.textSize === 100 ? "" : `${settings.textSize}%`;
}

export default function AccessibilityMenu({ labels, compact = false }) {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(DEFAULTS);
  const ref = useRef(null);

  // The saved settings are already applied to <html> by the boot script;
  // the menu reads them when it opens, so its controls show the right state.
  function toggleOpen() {
    if (!open) {
      try {
        const saved = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) || "null");
        if (saved) setSettings({ ...DEFAULTS, ...saved });
      } catch {}
    }
    setOpen(!open);
  }

  function update(patch) {
    const next = { ...settings, ...patch };
    setSettings(next);
    apply(next);
    try {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  // close on outside click / Escape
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
        className={`${styles.trigger} ${compact ? styles.triggerCompact : ""}`}
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={toggleOpen}
      >
        {labels.accessibility}
        <Icon name="caret-white" color="white" className={open ? styles.caretUp : styles.caretDown} />
      </button>

      {open && (
        <div id="a11y-panel" className={styles.panel}>
          <div className={styles.panelRow}>
            <span id="a11y-contrast">{labels.highContrast}</span>
            <Toggle
              checked={settings.contrast}
              onChange={(v) => update({ contrast: v })}
              label={labels.highContrast}
            />
          </div>
          <div className={styles.panelRow}>
            <span>{labels.animations}</span>
            <Toggle
              checked={settings.animations}
              onChange={(v) => update({ animations: v })}
              label={labels.animations}
            />
          </div>
          <div className={styles.panelRow}>
            <span>{labels.textSize}</span>
            <Slider
              min={100}
              max={150}
              step={10}
              value={settings.textSize}
              onChange={(v) => update({ textSize: v })}
              label={labels.textSize}
            />
          </div>
        </div>
      )}
    </div>
  );
}
