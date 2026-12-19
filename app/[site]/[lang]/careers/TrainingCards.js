import Panel from "@/components/Panel/Panel";
import styles from "./TrainingCards.module.css";

/**
 * The two trainings, one card each (client's mockup, not in Figma).
 *   columns: [a, b]; rows: [{ label, values: [a, b] }] in this order:
 *   length, type, the hour counts, what follows the training
 */
export default function TrainingCards({ columns, rows }) {
  const [length, type, ...rest] = rows;
  const after = rest.pop();

  return (
    <ul className={styles.cards}>
      {columns.map((column, i) => (
        <Panel as="li" key={column} padding="small" className={styles.card}>
          <h3 className={styles.name}>{column}</h3>

          <dl>
            <dt className="visually-hidden">{length.label}</dt>
            <dd className={styles.length}>{length.values[i]}</dd>
            <dt className="visually-hidden">{type.label}</dt>
            <dd>{type.values[i]}</dd>
          </dl>

          <dl className={styles.hours}>
            {rest.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.values[i]}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.after}>
            <span className="visually-hidden">{after.label}: </span>
            {after.values[i]}
          </p>
        </Panel>
      ))}
    </ul>
  );
}
