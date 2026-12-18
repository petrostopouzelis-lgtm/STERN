import SmoothDetails from "@/components/SmoothDetails/SmoothDetails";
import styles from "./Accordion.module.css";

/**
 * Expandable panel built on native <details>/<summary>
 * (keyboard and screen-reader friendly, works without JavaScript), opening and
 * closing with a short animation (components/SmoothDetails).
 *
 * size
 *   "large"  Figma "Frame 131..138" (care pathway pages): 28px title
 *   "small"  Figma "Read More" boxes (care-rights articles): 24px title
 * headingLevel  makes the title a heading, e.g. 3 (default: plain text)
 */
export default function Accordion({ title, children, size = "large", defaultOpen = false, headingLevel, className = "" }) {
  const Title = headingLevel ? `h${headingLevel}` : "span";
  return (
    <SmoothDetails className={`${styles.accordion} ${styles[size]} ${className}`} open={defaultOpen}>
      <summary className={styles.summary}>
        <Title className={styles.title}>{title}</Title>
        <span className={styles.arrow} aria-hidden="true" />
      </summary>
      <div className={styles.content}>{children}</div>
    </SmoothDetails>
  );
}
