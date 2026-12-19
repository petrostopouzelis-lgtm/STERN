import Icon from "@/components/Icon/Icon";
import styles from "./ContactInfo.module.css";

/**
 * One contact line with icon (Figma "contact info").
 * type: "location" | "email" | "phone" | "fax" | "person"
 * tone: "brand" (green text) | "white" (on the green contact box)
 * breakLabel: put the label ("Email:") on its own line below 1200px (Contact page tablet/mobile frames)
 */
export default function ContactInfo({ type, label, children, href, tone = "brand", breakLabel = false, className = "" }) {
  return (
    <p className={`${styles.row} ${styles[tone]} ${breakLabel ? styles.breakLabel : ""} ${className}`}>
      <Icon name={type} color={tone === "white" ? "white" : "brand"} />
      <span className={styles.text}>
        {label && <span className={styles.label}>{label} </span>}
        {href ? (
          <a href={href} className={styles.link}>
            {children}
          </a>
        ) : (
          children
        )}
      </span>
    </p>
  );
}
