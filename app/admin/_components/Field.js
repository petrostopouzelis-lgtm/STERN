"use client";

/**
 * One labelled form field for the admin forms.
 *   type: "text" (default), "date", "email", "tel", "textarea"
 *   error: message from the Server Action
 */
export default function Field({ name, label, hint, error, type = "text", wide = false, required = false, ...rest }) {
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const common = { id: name, name, required, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, ...rest };

  return (
    <div className={`admin-field ${wide ? "admin-field--wide" : ""}`}>
      <label htmlFor={name}>
        {label}
        {required && " *"}
      </label>
      {hint && (
        <span id={hintId} className="admin-hint">
          {hint}
        </span>
      )}
      {type === "textarea" ? <textarea {...common} /> : <input type={type} {...common} />}
      {error && (
        <span id={errorId} className="admin-error">
          {error}
        </span>
      )}
    </div>
  );
}
