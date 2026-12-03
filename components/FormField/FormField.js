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

/**
 * Dashed upload box (Figma "CV & Cover Letter" / "Upload File").
 * fileName: shown in place of the button text once files are chosen (the parent
 * keeps it, via onChange).
 */
export function FileUpload({ id, label, buttonLabel, accept, multiple = false, required = false, fileName, onChange }) {
  return (
    <div className={styles.field}>
      <span className={styles.label} id={`${id}-label`}>
        {label}
      </span>
      <label htmlFor={id} className={styles.upload}>
        <span className={styles.uploadInner}>{fileName || buttonLabel}</span>
        <input
          id={id}
          name={id}
          type="file"
          accept={accept}
          multiple={multiple}
          required={required}
          onChange={onChange}
          className="visually-hidden"
          aria-labelledby={`${id}-label`}
        />
      </label>
    </div>
  );
}
