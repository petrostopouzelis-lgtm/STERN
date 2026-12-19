import { href } from "@/lib/routes";
import ServiceTile from "@/components/ServiceTile/ServiceTile";
import styles from "./page.module.css";

/**
 * The care services on the home page.
 *   tiles: [{ icon, label }]; icon = the slug of the service's post (content/care-posts.js)
 *   linked: to the posts (their pages can be switched off in /admin/care)
 */
export default function ServiceTiles({ tiles, linked, lang }) {
  return (
    <ul className={styles.tiles}>
      {tiles.map(({ icon, label }) => (
        <li key={icon}>
          <ServiceTile href={linked ? href("services", lang, icon) : undefined} icon={icon} label={label} className={styles.tile} />
        </li>
      ))}
    </ul>
  );
}
