import { spokenLanguages } from "@/content/home";
import styles from "./LanguagesBox.module.css";

/**
 * Gradient box listing "We speak …" in each language (Figma "Frame 21").
 * Used on the home and About pages. Each line carries its language code so
 * screen readers pronounce it correctly.
 */
export default function LanguagesBox({ className = "" }) {
  return (
    <ul className={`${styles.box} ${className}`}>
      {spokenLanguages.map((item) => (
        <li key={item.lang} lang={item.lang} dir={item.dir || "auto"}>
          {item.text}
        </li>
      ))}
    </ul>
  );
}
