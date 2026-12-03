import Link from "next/link";
import Icon from "@/components/Icon/Icon";
import styles from "./PostSidebar.module.css";

/**
 * "Other Posts" box (Figma component "Frame 129"): link groups under a title
 * that opens and closes the box (Figma: Default = closed, Variant2 = open; the
 * pages show it open). Built on <details> so it works without JavaScript.
 *
 *   groups: [{ title, links: [{ label, href }] }]
 */
export default function PostSidebar({ title, groups, className = "" }) {
  return (
    <nav className={`${styles.sidebar} ${className}`} aria-label={title}>
      <details className={styles.details} open>
        <summary className={styles.summary}>
          <span>{title}</span>
          <span className={styles.arrow} aria-hidden="true" />
        </summary>
        <div className={styles.groups}>
          {groups.map((group) => (
            <div key={group.title} className={styles.group}>
              <p className={styles.groupTitle}>{group.title}</p>
              <ul className={styles.links}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      <Icon name="sub-arrow" className={styles.linkIcon} />
                      <span className={styles.linkLabel}>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </nav>
  );
}
