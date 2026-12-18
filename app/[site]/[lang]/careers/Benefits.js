import Icon from "@/components/Icon/Icon";
import styles from "./Benefits.module.css";

/** What we offer, as cards with an icon (client's mockup, not in Figma). items: [{ icon, title, text }] */
export default function Benefits({ items }) {
  return (
    <ul className={styles.benefits}>
      {items.map((item) => (
        <li key={item.title} className={styles.benefit}>
          <span className={styles.icon}>
            <Icon name={item.icon} color="current" width="100%" height="100%" />
          </span>
          <div className={styles.body}>
            <p className={styles.title}>{item.title}</p>
            <p className={styles.text}>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
