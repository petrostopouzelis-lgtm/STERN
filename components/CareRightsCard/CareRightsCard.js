import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import styles from "./CareRightsCard.module.css";

/**
 * "I am a Care Taker" / "I am a Care Receiver" card with a white button
 * (Services page, Consultation box). Layout and icons from the client's
 * reference instead of Figma: icon, title, text and button in a centred column.
 *
 * tone  "pale" (light pink, deep pink icon and title) | "blue" (navy, white text)
 * text  optional line between title and button
 *
 *   <CareRightsCard tone="pale" icon="hand-heart" title="…" buttonLabel="…" href="…" />
 */
export default function CareRightsCard({ icon, title, text, buttonLabel, href, tone = "pale", headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <div className={`${styles.card} ${styles[tone]}`}>
      <Icon name={icon} color="current" className={styles.icon} />
      <Heading className={styles.title}>{title}</Heading>
      {text && <p className={styles.text}>{text}</p>}
      <Button href={href} variant="light" fullWidth className={styles.button}>
        {buttonLabel}
      </Button>
    </div>
  );
}
