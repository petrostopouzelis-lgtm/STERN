import Link from "@/components/Link/Link";
import Icon from "@/components/Icon/Icon";
import styles from "./ServiceTile.module.css";

/**
 * Square service link (Figma "Treatment Care", "Basic Care", ... 160px wide).
 * Default: solid brand colour. Hover: gradient with white border, bold label.
 * Without href: a plain tile, no link and no hover.
 * --tile-min-height, --tile-label-min-height: for wide tiles with one-line labels.
 */
export default function ServiceTile({ href, icon, label, className = "" }) {
  const Tile = href ? Link : "div";
  return (
    <Tile {...(href && { href })} className={`${styles.tile} ${className}`}>
      <span className={styles.iconSlot}>
        <Icon name={icon} color="white" />
      </span>
      <span className={styles.label}>{label}</span>
    </Tile>
  );
}
