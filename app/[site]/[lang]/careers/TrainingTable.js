import Panel from "@/components/Panel/Panel";
import styles from "./TrainingTable.module.css";

/**
 * The two trainings side by side (not in Figma). On phones each row's label sits
 * above its two values; the roles keep it a table for screen readers there.
 *   caption; columns: [a, b]; rows: [{ label, values: [a, b] }]
 */
export default function TrainingTable({ caption, columns, rows }) {
  return (
    <Panel padding="small">
      <table role="table" className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <td role="cell" className={styles.corner} />
            {columns.map((column) => (
              <th key={column} role="columnheader" scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row) => (
            <tr key={row.label} role="row">
              <th role="rowheader" scope="row">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td key={columns[i]} role="cell">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}
