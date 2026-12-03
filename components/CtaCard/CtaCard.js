import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import styles from "./CtaCard.module.css";

/**
 * Closing call-to-action card (Figma "Consultation", "News", "Services").
 * tone: "primary" (green) | "pale" (pink) | "blue" (navy)
 */
export default function CtaCard({ icon, text, buttonLabel, href, tone = "primary" }) {
  return (
    <div className={`${styles.card} ${styles[tone]}`}>
      <span className={styles.iconSlot}>
        <Icon name={icon} color="white" />
      </span>
      <p className={styles.text}>{text}</p>
      <Button href={href} variant="light" fullWidth className={styles.button}>
        {buttonLabel}
      </Button>
    </div>
  );
}
