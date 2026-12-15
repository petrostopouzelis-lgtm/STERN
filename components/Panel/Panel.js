import styles from "./Panel.module.css";

/**
 * Framed content box with a gradient border (Figma: "Care Made for You",
 * "How we Care", "Consultation" boxes, the care-level / care-rights cards).
 */
export default function Panel({ as: Tag = "div", children, className = "", padding = "large", ...props }) {
  return <Tag className={`${styles.panel} ${styles[padding]} ${className}`} {...props}>{children}</Tag>;
}
