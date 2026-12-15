"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";
import FormField from "@/components/FormField/FormField";
import Link from "@/components/Link/Link";
import { feedbackMail } from "@/lib/feedback-mail";
import styles from "./FeedbackForm.module.css";

/**
 * Feedback form (not in Figma, built like the application form). It needs no
 * backend: it opens the visitor's email program with the message filled in, so
 * nothing reaches the website. If that changes, change the "Feedback" section
 * of content/legal/privacy.js too.
 *
 * t: content/feedback.js `form`; email: the company's address; privacyHref: privacy policy.
 */
export default function FeedbackForm({ t, email, privacyHref }) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    window.location.href = feedbackMail({
      email,
      subject: `${t.subject}: ${data.get("topic")}`,
      message: data.get("message"),
      details: [
        [t.page, data.get("page")],
        [t.name, data.get("name")],
      ],
    });
    setOpened(true);
  }

  return (
    // action: without JavaScript the browser opens the email program itself
    <form className={styles.form} action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={handleSubmit}>
      <fieldset className={styles.topics}>
        <legend className={styles.label}>{t.topic}</legend>
        {t.topics.map((topic) => (
          <label key={topic} className={styles.topic}>
            <input type="radio" name="topic" value={topic} required />
            <span>{topic}</span>
          </label>
        ))}
      </fieldset>

      {/* 1500 characters: some email programs cut longer prepared messages */}
      <FormField id="message" label={t.message} as="textarea" required maxLength={1500} />
      <div className={styles.pair}>
        <FormField id="page" label={t.page} placeholder={t.pagePlaceholder} maxLength={200} />
        <FormField id="name" label={t.name} autoComplete="name" maxLength={100} />
      </div>

      <div className={styles.notes}>
        <p>{t.how}</p>
        <p>{t.health}</p>
        <p>
          {t.privacy}
          <Link href={privacyHref} className={styles.link}>
            {t.privacyLink}
          </Link>
          .
        </p>
      </div>

      <div className={styles.actions}>
        <Button type="submit">{t.submit}</Button>
      </div>
      <p role="status" className={opened ? styles.done : "visually-hidden"}>
        {opened && (
          <>
            {t.done}
            <a href={`mailto:${email}`} className={styles.link}>
              {email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
