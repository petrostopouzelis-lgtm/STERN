"use client";

/**
 * One labelled field: label (with "optional" where it is), the hint under it,
 * the control, and the error in the admin's language.
 *   type: "text" | "date" | "email" | "tel" | "textarea"
 *   error: an error code (see errors in _lib/dictionary.js)
 *   counter: shows "123 / 160" under a summary
 */
export default function Field({ name, label, hint, error, t, type = "text", optional = false, counter, className = "", ...rest }) {
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const common = { id: name, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, ...rest };
  const length = typeof rest.value === "string" ? rest.value.length : 0;

  return (
    <div className={`ad-field ${className}`}>
      <div className="ad-field-label">
        <label htmlFor={name}>{label}</label>
        {optional && <span className="ad-optional">{t.form.optional}</span>}
      </div>
      {hint && (
        <p id={hintId} className="ad-hint">
          {hint}
        </p>
      )}
      {type === "textarea" ? <textarea {...common} /> : <input type={type} {...common} />}
      {(error || counter) && (
        <div className="ad-field-foot">
          {error ? (
            <p id={errorId} className="ad-error">
              {t.errors[error] ?? error}
            </p>
          ) : (
            <span />
          )}
          {counter && <span className={`ad-counter ${length > 160 ? "is-over" : ""}`}>{t.form.chars.replace("{n}", length)}</span>}
        </div>
      )}
    </div>
  );
}
