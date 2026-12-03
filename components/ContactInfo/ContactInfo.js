import Icon from "@/components/Icon/Icon";
import styles from "./ContactInfo.module.css";

/**
 * One contact line with icon (Figma "contact info").
 * type: "location" | "email" | "phone" | "fax" | "person"
 * tone: "brand" (green text) | "white" (on the green contact box)
 */
export default function ContactInfo({ type, label, children, href, tone = "brand" }) {
  return (
    <p className={`${styles.row} ${styles[tone]}`}>
      <Icon name={type} color={tone === "white" ? "white" : "brand"} />
      <span>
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
