"use client";

import { useEffect, useRef } from "react";

const DURATION = 320; // ms
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

/**
 * A native <details> that opens and closes with a short height animation and
 * a fade of its content (accordions, the "Other Posts" box, the rights pages'
 * contents). Without JavaScript, or with reduced motion (OS setting or
 * "Animations" off in the accessibility menu), it opens instantly as before.
 *
 * While closing, the element keeps [open] (so the content stays visible) and
 * gets [data-closing]: rotate the arrow with `[open]:not([data-closing])`.
 *
 *   <SmoothDetails className={styles.details} open={false}>
 *     <summary>…</summary>
 *     …content
 *   </SmoothDetails>
 */
export default function SmoothDetails({ open = false, className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const details = ref.current;
    const summary = details.querySelector(":scope > summary");
    if (!summary) return;
    let running = [];

    const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";
    const stop = () => {
      for (const animation of running) animation.cancel();
      running = [];
    };

    const onClick = (event) => {
      if (still()) return;
      event.preventDefault();
      const closing = details.open && !details.hasAttribute("data-closing");
      // height and padding (some boxes have more padding when open)
      const measure = () => {
        const style = getComputedStyle(details);
        return { height: `${details.getBoundingClientRect().height}px`, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom };
      };
      // where it is now (also halfway through an earlier click)
      const from = measure();
      const content = [...details.children].filter((child) => child !== summary);
      const shown = content.map((child) => (details.open ? Number(getComputedStyle(child).opacity) : 0));
      stop();

      // where it ends
      details.removeAttribute("data-closing");
      details.open = !closing;
      const to = measure();
      details.open = true;
      if (closing) details.setAttribute("data-closing", "");

      const timing = { duration: DURATION, easing: EASING };
      const height = details.animate([{ ...from, overflow: "hidden" }, { ...to, overflow: "hidden" }], timing);
      running = [height, ...content.map((child, i) => child.animate({ opacity: [shown[i], closing ? 0 : 1] }, { ...timing, fill: "forwards" }))];

      height.onfinish = () => {
        if (closing) {
          details.open = false;
          details.removeAttribute("data-closing");
        }
        stop();
      };
    };

    summary.addEventListener("click", onClick);
    return () => {
      summary.removeEventListener("click", onClick);
      stop();
    };
  }, []);

  return (
    <details ref={ref} className={className} open={open}>
      {children}
    </details>
  );
}
