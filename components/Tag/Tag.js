import styles from "./Tag.module.css";

/**
 * Small label that says what a card is (not in Figma): a job or an internship.
 * tone: "brand" | "light" (the company's light colour)
 *   <Tag tone="light">Ausbildung</Tag>
 */
export default function Tag({ tone = "brand", children, className = "" }) {
  return <span className={`${styles.tag} ${styles[tone]} ${className}`}>{children}</span>;
}
