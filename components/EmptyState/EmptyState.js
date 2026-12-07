import Panel from "@/components/Panel/Panel";
import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import styles from "./EmptyState.module.css";

/**
 * Shown where a list has nothing in it yet (no news posts, no job openings).
 * Figma has no design for it: built from the site's parts, a gradient-framed
 * panel (as "Care Made for You") with a service icon, a heading, one sentence
 * and one way onward.
 *
 *   <EmptyState icon="news" title="…" text="…" button={{ label: "…", href: "…" }} />
 */
export default function EmptyState({ icon, title, text, button, headingLevel: Heading = "h2", id }) {
  return (
    <Panel padding="xl" className={styles.empty}>
      <span className={styles.iconSlot}>
        <Icon name={icon} size={56} color="gradient" />
      </span>
      <Heading id={id} className={`header-main ${styles.title}`}>
        {title}
      </Heading>
      <p className={`content-main ${styles.text}`}>{text}</p>
      {button && (
        <Button href={button.href} className={styles.button}>
          {button.label}
        </Button>
      )}
    </Panel>
  );
}
