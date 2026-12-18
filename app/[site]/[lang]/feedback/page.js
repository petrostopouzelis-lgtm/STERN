import { getBrand } from "@/lib/brand";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getFeedbackContent } from "@/content/feedback";
import ContactInfo from "@/components/ContactInfo/ContactInfo";
import FeedbackForm from "@/components/FeedbackForm/FeedbackForm";
import PageHead from "@/components/PageHead/PageHead";
import styles from "./page.module.css";

/* Feedback form, linked in the footer (not in Figma). Text: content/feedback.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getFeedbackContent(lang);
  return pageMetadata({ route: "feedback", lang, title: t.metaTitle, description: t.text });
}

export default async function FeedbackPage({ params }) {
  const { lang } = await params;
  const t = getFeedbackContent(lang);
  const c = (await getBrand()).contact;
  const email = c.feedbackEmail || c.email;

  return (
    <div className={`container ${styles.page}`}>
      <PageHead title={t.title} text={t.text} />

      <section className={styles.section} aria-labelledby="feedback-form">
        <h2 id="feedback-form" className="title-secondary">
          {t.form.title}
        </h2>
        <FeedbackForm t={t.form} email={email} privacyHref={href("privacy", lang)} />
      </section>

      <section className={styles.section} aria-labelledby="feedback-other">
        <h2 id="feedback-other" className="title-secondary">
          {t.other.title}
        </h2>
        <p className="content-main">{t.other.text}</p>
        <address className={styles.contact}>
          <ContactInfo type="phone" label={t.other.phone} href={c.phone.href}>
            {c.phone.label}
          </ContactInfo>
          {c.phone2 && (
            <ContactInfo type="phone" label={t.other.phone} href={c.phone2.href}>
              {c.phone2.label}
            </ContactInfo>
          )}
          <ContactInfo type="email" label={t.other.email} href={`mailto:${email}`}>
            {email}
          </ContactInfo>
          <ContactInfo type="location">
            {c.street}, {c.city}
          </ContactInfo>
        </address>
      </section>
    </div>
  );
}
