import Link from "@/components/Link/Link";
import Logo from "@/components/Logo/Logo";
import styles from "./Footer.module.css";

/** Site footer (Figma "header extras", footer variant): white logo, legal links, copyright. */
export default function Footer({ links, copyright, homeHref, homeLabel }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link href={homeHref} aria-label={homeLabel}>
          <Logo color="white" width={142} />
        </Link>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.copyright}>{copyright}</p>
      </div>
    </footer>
  );
}
