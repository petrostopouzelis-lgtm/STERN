import Button from "@/components/Button/Button";
import AccessibilityMenu from "./AccessibilityMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import styles from "./TopBar.module.css";

/**
 * Gradient bar above the header (Figma "header extras", top variant):
 * accessibility menu, language switcher, emergency contact.
 * Desktop/tablet: one row, right-aligned. Mobile: two dropdowns on one row,
 * full-width emergency button below.
 */
export default function TopBar({ lang, dict, brand }) {
  const languages = { de: "Deutsch", en: "English" };
  return (
    <div className={styles.bar} data-top-bar>
      <div className={`container ${styles.inner}`}>
        <div className={styles.dropdowns}>
          <AccessibilityMenu labels={{ ...dict.topBar, ...dict.accessibilityMenu }} />
          <LanguageSwitcher lang={lang} languages={languages} label={dict.topBar.language} />
        </div>
        <Button
          href={brand.contact.emergency.href}
          variant="emergency"
          className={styles.emergency}
          aria-label={`${dict.topBar.emergency}: ${brand.contact.emergency.label}`}
        >
          {dict.topBar.emergency}
        </Button>
      </div>
    </div>
  );
}
