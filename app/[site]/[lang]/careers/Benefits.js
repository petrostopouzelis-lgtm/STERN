import Icon from "@/components/Icon/Icon";
import styles from "./Benefits.module.css";

/** What we offer, as a grid of short points (not in Figma). items: [{ title, text }] */
export default function Benefits({ items }) {
  return (
    <ul className={styles.benefits}>
      {items.map((item) => (
        <li key={item.title} className={styles.benefit}>
          <Icon name="bullet" color="gradient" />
          <div>
            <p className={styles.title}>{item.title}</p>
            <p className={styles.text}>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
