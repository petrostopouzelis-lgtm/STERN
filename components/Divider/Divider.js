import styles from "./Divider.module.css";

/**
 * Gradient line with diamond ends (Figma "divider" / "decoration line").
 * Drawn in CSS so it stretches to any width without distorting the diamonds.
 *
 *   <Divider />                       full-width line
 *   <Divider>{icons}</Divider>        two lines with content in the middle
 *   <Divider solid />                 brand colour instead of the gradient (Mission page list)
 */
export default function Divider({ children, solid = false, className = "" }) {
  if (!children) {
    return <div className={`${styles.line} ${solid ? styles.solid : ""} ${className}`} role="presentation" />;
  }
  return (
    <div className={`${styles.withContent} ${className}`}>
      <div className={`${styles.line} ${styles.left}`} role="presentation" />
      <div className={styles.content}>{children}</div>
      <div className={`${styles.line} ${styles.right}`} role="presentation" />
    </div>
  );
}
