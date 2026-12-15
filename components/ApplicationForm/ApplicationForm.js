"use client";

import { useState } from "react";
import Link from "@/components/Link/Link";
import Button from "@/components/Button/Button";
import FormField, { FileUpload } from "@/components/FormField/FormField";
import Toggle from "@/components/Toggle/Toggle";
import styles from "./ApplicationForm.module.css";

/**
 * Job application form (Figma Careers page "Frame 11": grey box, labels on top,
 * two fields per row, one per row on phones).
 *
 * TODO backend: there is no endpoint for applications yet. Until one is
 * connected, submitting only runs the browser's field checks and sends nothing.
 * Hook the request up in `handleSubmit` (the files are in the "cv" field).
 *
 * The "keep my application" switch starts off: keeping data for future roles
 * needs the applicant's active consent (GDPR), although Figma shows it on.
 *
 * t: content/careers.js `apply.form`; privacyHref: link to the privacy policy.
 */
export default function ApplicationForm({ t, privacyHref }) {
  const [keep, setKeep] = useState(false);
  const [fileName, setFileName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
  }

  function handleFiles(event) {
    setFileName([...event.target.files].map((file) => file.name).join(", "));
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.pair}>
        <FormField
          id="apply-first-name"
          label={t.firstName}
          placeholder={t.firstNamePlaceholder}
          autoComplete="given-name"
          required
        />
        <FormField
          id="apply-last-name"
          label={t.lastName}
          placeholder={t.lastNamePlaceholder}
          autoComplete="family-name"
          required
        />
      </div>
      <div className={styles.pair}>
        <FormField
          id="apply-email"
          label={t.email}
          type="email"
          placeholder={t.emailPlaceholder}
          autoComplete="email"
          required
        />
        <FormField id="apply-position" label={t.position} placeholder={t.positionPlaceholder} />
      </div>
      <div className={`${styles.pair} ${styles.messageRow}`}>
        <FormField id="apply-message" label={t.message} as="textarea" placeholder={t.messagePlaceholder} />
        <FileUpload
          id="cv"
          label={t.files}
          buttonLabel={t.filesButton}
          accept=".pdf,.doc,.docx,.odt"
          multiple
          fileName={fileName}
          onChange={handleFiles}
        />
      </div>

      <p className={styles.note}>
        {t.privacy}
        <Link href={privacyHref} className={styles.privacyLink}>
          {t.privacyLink}
        </Link>
        {t.privacyAfter}
      </p>

      <div className={styles.keep}>
        <label htmlFor="apply-keep" className={styles.note}>
          {t.keep}
        </label>
        <Toggle id="apply-keep" checked={keep} onChange={setKeep} />
        <input type="hidden" name="keepApplication" value={keep ? "yes" : "no"} />
      </div>

      <div className={styles.actions}>
        <Button type="submit">{t.submit}</Button>
      </div>
    </form>
  );
}
