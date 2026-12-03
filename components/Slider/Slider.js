"use client";

import styles from "./Slider.module.css";

/** Range slider (Figma "Slider", 125 x 24). A native <input type="range">, so it works with keyboard and screen readers. */
export default function Slider({ value, onChange, min = 0, max = 100, step = 1, label, id }) {
  return (
    <input
      type="range"
      id={id}
      className={styles.slider}
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={label}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
