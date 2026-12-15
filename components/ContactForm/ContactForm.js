"use client";

import Link from "@/components/Link/Link";
import Button from "@/components/Button/Button";
import styles from "./ContactForm.module.css";

/**
 * Contact form (Figma Contact page "Frame 11": grey box, labels on the left,
 * on top on phones).
 *
 * TODO backend: there is no endpoint to send the message to yet. Until one is
 * connected, submitting only runs the browser's field checks and sends nothing
 * (no data ends up in the URL). Hook the request up in `handleSubmit`.
 *
 * t: content/contact.js `form`; privacyHref: link to the privacy policy.
 */
export default function ContactForm({ t, privacyHref }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* one visible label for both name fields; each field is named by its placeholder text */}
      <div className={`${styles.row} ${styles.top}`} role="group" aria-labelledby="contact-name">
        <p id="contact-name" className={styles.label}>
          {t.name}
        </p>
        <div className={styles.names}>
          <input
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            placeholder={t.firstName}
            aria-label={t.firstName}
            className={styles.control}
          />
          <input
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            placeholder={t.lastName}
            aria-label={t.lastName}
            className={styles.control}
          />
        </div>
      </div>

      <div className={`${styles.row} ${styles.middle}`}>
        <label htmlFor="contact-email" className={styles.label}>
          {t.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={t.emailPlaceholder}
          className={styles.control}
        />
      </div>

      <div className={`${styles.row} ${styles.top}`}>
        <label htmlFor="contact-message" className={styles.label}>
          {t.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder={t.messagePlaceholder}
          className={`${styles.control} ${styles.message}`}
        />
      </div>

      <p className={styles.privacy}>
        {t.privacy}
        {t.privacyBreak && <br />}
        {t.privacyMore}
        <Link href={privacyHref} className={styles.privacyLink}>
          {t.privacyLink}
        </Link>
      </p>

      <div className={styles.actions}>
        <Button type="submit">{t.submit}</Button>
      </div>
    </form>
  );
}
