"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollArea.module.css";

const EASE = 0.12; // share of the remaining distance covered per 60 Hz frame (wheel easing)
const LINE = 40; // px per wheel "line" (Firefox reports lines)

/**
 * A fixed-height box that scrolls vertically (Mission "self-determined life",
 * Services "How we care"): no scrollbar, the top and bottom edges fade out
 * while there is more to scroll that way, and the mouse wheel glides instead
 * of jumping. At either end the wheel scrolls the page again. Touch and
 * keyboard stay native; with reduced motion (OS setting or "Animations" off in
 * the accessibility menu) the wheel is native too and the fades don't animate.
 *
 *   <ScrollArea className={styles.scrollBox} labelledBy="heading-id">…</ScrollArea>
 *   className: the box height (from the page's Figma frame)
 *   labelledBy: the section heading's id; the box is a named region and
 *   focusable, so it can be scrolled with the keyboard
 */
export default function ScrollArea({ className = "", labelledBy, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const box = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // fades: data-before / data-after while there is more above / below
    const update = () => {
      const max = box.scrollHeight - box.clientHeight;
      box.toggleAttribute("data-before", box.scrollTop > 1);
      box.toggleAttribute("data-after", box.scrollTop < max - 1);
    };

    // wheel easing: the box glides towards a target instead of jumping
    let target = 0;
    let current = 0;
    let frame = 0;
    let last = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const step = (now) => {
      // the same speed at 60 Hz and on faster screens
      const ease = 1 - Math.pow(1 - EASE, Math.min(4, (now - (last || now - 16.7)) / 16.7));
      last = now;
      const diff = target - current;
      current = Math.abs(diff) < 0.5 ? target : current + diff * ease;
      box.scrollTo({ top: current, behavior: "instant" });
      frame = current === target ? 0 : requestAnimationFrame(step);
      if (!frame) last = 0;
    };
    const onWheel = (event) => {
      if (reduce.matches || document.documentElement.dataset.motion === "off" || event.ctrlKey || event.deltaY === 0) return;
      const max = box.scrollHeight - box.clientHeight;
      if (!frame) target = current = box.scrollTop;
      const delta = event.deltaY * (event.deltaMode === 1 ? LINE : event.deltaMode === 2 ? box.clientHeight : 1);
      if ((delta < 0 && target <= 0) || (delta > 0 && target >= max)) return; // at the end: the page scrolls
      event.preventDefault();
      target = Math.min(max, Math.max(0, target + delta));
      if (!frame) frame = requestAnimationFrame(step);
    };

    update();
    box.addEventListener("scroll", update, { passive: true });
    box.addEventListener("wheel", onWheel, { passive: false });
    // any other way of scrolling takes over from the easing
    for (const type of ["pointerdown", "touchstart", "keydown"]) box.addEventListener(type, stop, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(box);
    if (box.firstElementChild) resize.observe(box.firstElementChild);
    return () => {
      stop();
      box.removeEventListener("scroll", update);
      box.removeEventListener("wheel", onWheel);
      for (const type of ["pointerdown", "touchstart", "keydown"]) box.removeEventListener(type, stop);
      resize.disconnect();
    };
  }, []);

  return (
    <div className={styles.frame}>
      <div ref={ref} className={`${styles.box} ${className}`} tabIndex={0} role="region" aria-labelledby={labelledBy} data-after="">
        {children}
      </div>
    </div>
  );
}
