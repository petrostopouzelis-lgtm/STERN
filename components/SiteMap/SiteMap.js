import Icon from "@/components/Icon/Icon";
import Link from "@/components/Link/Link";
import Panel from "@/components/Panel/Panel";
import styles from "./SiteMap.module.css";

function Links({ links, className = "" }) {
  return (
    <ul className={`${styles.links} ${className}`}>
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={styles.link}>
            <Icon name="sub-arrow" className={styles.icon} />
            <span className={styles.label}>{link.label}</span>
          </Link>
          {link.children?.length > 0 && <Links links={link.children} className={styles.children} />}
        </li>
      ))}
    </ul>
  );
}

/** The site map page's boxes, one per part of the site. groups: lib/site-map.js */
export default function SiteMap({ groups }) {
  return (
    <div className={styles.groups}>
      {groups.map((group) => (
        <Panel key={group.id} as="section" padding="medium" className={`${styles.group} ${group.wide ? styles.wide : ""}`} aria-labelledby={`site-map-${group.id}`}>
          <h2 id={`site-map-${group.id}`} className="header-secondary">
            {group.title}
          </h2>
          <Links links={group.links} />
        </Panel>
      ))}
    </div>
  );
}
