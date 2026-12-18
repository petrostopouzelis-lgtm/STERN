import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import styles from "./CareRightsCard.module.css";

/**
 * "I am a Care Taker" / "I am a Care Receiver" card with a white button
 * (Figma Services page, "News" / "Services" cards in the Consultation box).
 *
 * tone  "pale" (pink) | "blue" (navy)
 * text  optional line between title and button
 *
 *   <CareRightsCard tone="pale" icon="additional-services" title="…" buttonLabel="…" href="…" />
 */
export default function CareRightsCard({ icon, title, text, buttonLabel, href, tone = "pale", headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className={`${styles.card} ${styles[tone]}`}>
      <div className={styles.head}>
        <span className={styles.iconSlot}>
          <Icon name={icon} color="white" width="100%" height="100%" className={styles.icon} />
        </span>
        <Heading className={styles.title}>{title}</Heading>
      </div>
      {text && <p className={styles.text}>{text}</p>}
      <Button href={href} variant="light" fullWidth className={styles.button}>
        {buttonLabel}
      </Button>
    </div>
  );
}
