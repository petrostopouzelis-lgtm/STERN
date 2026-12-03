"use client";

import styles from "./SearchField.module.css";

/**
 * Search input (Figma "search", type=bar).
 * There is no search page yet, so submitting does nothing until `action` is set.
 */
export default function SearchField({ label, placeholder, action, autoFocus = false }) {
  return (
    <form
      role="search"
      className={styles.form}
      action={action}
      onSubmit={action ? undefined : (e) => e.preventDefault()}
    >
      <label className="visually-hidden" htmlFor="site-search-input">
        {label}
      </label>
      <input
        id="site-search-input"
        type="search"
        name="q"
        className={styles.input}
        placeholder={placeholder}
        autoFocus={autoFocus}
      />
    </form>
  );
}
