import Link from "@/components/Link/Link";
import Icon from "@/components/Icon/Icon";
import SmoothDetails from "@/components/SmoothDetails/SmoothDetails";
import styles from "./PostSidebar.module.css";

/**
 * "Other Posts" box (Figma component "Frame 129"): link groups under a title
 * that opens and closes the box (Figma: Default = closed, Variant2 = open).
 * Built on <details> so it works without JavaScript; opens and closes with a
 * short animation (components/SmoothDetails).
 *
 *   groups: [{ title?, links: [{ label, href }] }]
 *   open: starts open (news post) or closed (career post)
 *   collapsible={false}: a plain box with a smaller title (career post
 *     "Our Job Openings")
 */
export default function PostSidebar({ title, groups, open = true, collapsible = true, className = "" }) {
  const list = (
    <div className={styles.groups}>
      {groups.map((group, i) => (
        <div key={group.title || i} className={styles.group}>
          {group.title && <p className={styles.groupTitle}>{group.title}</p>}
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
  );

  if (!collapsible) {
    return (
      <nav className={`${styles.sidebar} ${styles.plain} ${className}`} aria-label={title}>
        <p className={styles.plainTitle}>{title}</p>
        {list}
      </nav>
    );
  }

  return (
    <nav className={`${styles.sidebar} ${className}`} aria-label={title}>
      <SmoothDetails className={styles.details} open={open}>
        <summary className={styles.summary}>
          <span>{title}</span>
          <span className={styles.arrow} aria-hidden="true" />
        </summary>
        {list}
      </SmoothDetails>
    </nav>
  );
}
