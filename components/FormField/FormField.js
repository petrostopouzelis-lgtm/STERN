import styles from "./FormField.module.css";

/**
 * Labelled form field (Figma "text box" + contact / application forms).
 * as: "input" | "textarea"
 * Labels sit to the left on wide screens (contact form) or on top (application form): `labelPosition`.
 */
export default function FormField({
  id,
  label,
  as = "input",
  type = "text",
  placeholder,
  required = false,
  labelPosition = "top",
  rows = 5,
  ...props
}) {
  const Control = as;
  return (
    <div className={`${styles.field} ${styles[labelPosition]}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <Control
        id={id}
        name={id}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? rows : undefined}
        placeholder={placeholder}
        required={required}
        className={styles.control}
        {...props}
      />
    </div>
  );
}

/** Dashed upload box (Figma "CV & Cover Letter" / "Upload File"). */
export function FileUpload({ id, label, buttonLabel, accept }) {
  return (
    <div className={styles.field}>
      <span className={styles.label} id={`${id}-label`}>
        {label}
      </span>
      <label htmlFor={id} className={styles.upload}>
        <span className={styles.uploadInner}>{buttonLabel}</span>
        <input id={id} name={id} type="file" accept={accept} className="visually-hidden" aria-labelledby={`${id}-label`} />
      </label>
    </div>
  );
}
