import styles from "./BulletList.module.css";

/** List with the round gradient bullet (Figma "pointer"), used on About and Mission. */
export default function BulletList({ items, className = "" }) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {items.map((item, i) => (
        <li key={i} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
