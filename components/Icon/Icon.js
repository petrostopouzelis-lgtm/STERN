import styles from "./Icon.module.css";

/**
 * SVG icon from /public/icons, drawn with a CSS mask so its colour follows
 * the brand (and the current text colour) instead of being baked into the file.
 *
 * Sizes default to the icon's Figma size (see ICON_SIZES).
 *
 *   <Icon name="search" />                 // brand colour
 *   <Icon name="treatment-care" color="white" />
 *   <Icon name="accordion-closed" color="gradient" />
 */

export const ICON_SIZES = {
  // interface
  search: [32, 32],
  language: [32, 32],
  "language-white": [32, 32],
  menu: [31, 19],
  "caret-white": [21, 16],
  "caret-white-open": [21, 16],
  "caret-gradient": [21, 16],
  "caret-gradient-open": [21, 16],
  "accordion-closed": [24, 20],
  "accordion-open": [24, 20],
  bullet: [24, 30],
  "sub-arrow": [20, 26],
  dot: [8, 8],
  // contact
  location: [24, 24],
  email: [24, 24],
  phone: [24, 24],
  person: [24, 24],
  fax: [24, 20],
  // services (64px slot, artwork 56px high)
  "treatment-care": [50, 56],
  "basic-care": [64, 64],
  "home-care": [56, 56],
  "domestic-help": [54, 56],
  consultation: [59, 59],
  "preventative-care": [47, 56],
  "home-adaptation": [63, 58],
  "additional-services": [55, 56],
  news: [63, 56],
  "hand-heart": [64, 64], // Figma icons "caretaker"
  "heart-pulse": [64, 64], // Figma icons "care receiver"
  // careers benefits (Figma icons "dumbell", "langs", "study", "hands heart" …, with their 64px frame)
  dumbbell: [64, 64],
  translate: [64, 64],
  "graduation-cap": [64, 64],
  book: [64, 64],
  stethoscope: [64, 64],
  gift: [64, 64],
  sun: [64, 64],
  snowflake: [64, 64],
  "trend-up": [64, 64],
  "heart-handshake": [64, 64],
  home: [56, 53],
  "mobile-service": [56, 39],
};

export default function Icon({ name, color = "brand", size, width, height, className = "", label }) {
  const [w, h] = ICON_SIZES[name] || [24, 24];
  const scale = size ? size / Math.max(w, h) : 1;
  const style = {
    "--icon-url": `url(/icons/${name}.svg)`,
    width: width ?? Math.round(w * scale),
    height: height ?? Math.round(h * scale),
  };
  return (
    <span
      className={`${styles.icon} ${styles[color] || ""} ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
