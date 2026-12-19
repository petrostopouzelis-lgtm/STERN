import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import styles from "./ServiceCard.module.css";

/**
 * Service card with a large faded icon, title, text and a button
 * (Figma Services page, "Frame 68" … "Frame 86").
 *
 * iconSide  "start" icon left, button left | "end" icon right, button right
 *           Phones always show the icon on top and a full-width button.
 * href      without it the card has no button
 *
 *   <ServiceCard id="treatment-care" icon="treatment-care" title="…" text="…" buttonLabel="Read More" href="…" />
 */
export default function ServiceCard({ id, icon, title, text, buttonLabel, href, iconSide = "start", headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const titleId = `${id}-title`;
  return (
    <article className={`${styles.card} ${styles[iconSide]}`} aria-labelledby={titleId}>
      <span className={styles.iconSlot}>
        <Icon name={icon} width="100%" height="100%" className={styles.icon} />
      </span>
      <div className={styles.body}>
        <Heading id={titleId} className={styles.title}>
          {title}
        </Heading>
        <p className={styles.text}>{text}</p>
        {/* "Read More" alone is ambiguous in a list of links, so the title is added for screen readers */}
        {href && (
          <Button href={href} className={styles.button} aria-describedby={titleId}>
            {buttonLabel}
          </Button>
        )}
      </div>
    </article>
  );
}
