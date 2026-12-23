import { getBrand } from "@/lib/brand";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getFeedbackContent } from "@/content/feedback";
import { authorities } from "@/config/legal";
import BulletList from "@/components/BulletList/BulletList";
import Link from "@/components/Link/Link";
import ContactInfo from "@/components/ContactInfo/ContactInfo";
import FeedbackForm from "@/components/FeedbackForm/FeedbackForm";
import PageHead from "@/components/PageHead/PageHead";
import styles from "./page.module.css";

/* Feedback form, linked in the footer (not in Figma). Text: content/feedback.js */

/* "{legalNotice}" etc. in a complaints line become links */
function withLinks(text, links) {
  return text.split(/(\{\w+\})/).map((part, i) => {
    const key = part.match(/^\{(\w+)\}$/)?.[1];
    return key && links[key] ? <span key={i}>{links[key]}</span> : part;
  });
}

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

      <section id="beschwerden" className={styles.section} aria-labelledby="feedback-complaints">
        <h2 id="feedback-complaints" className="title-secondary">
          {t.complaints.title}
        </h2>
        <p className="content-main">{t.complaints.text}</p>
        {c.complaintsContact && (
          <p className="content-main">
            <strong>{t.complaints.contact}</strong> {c.complaintsContact}, <a href={`mailto:${email}`}>{email}</a>
          </p>
        )}
        <h3 className="header-main">{t.complaints.outsideTitle}</h3>
        <BulletList
          className="content-main"
          items={t.complaints.outside.map((line) =>
            withLinks(line, {
              legalNotice: <Link href={href("legalNotice", lang)}>{t.complaints.legalNotice}</Link>,
              updPhone: <a href={`tel:+49${authorities.patientAdvice.phone.replace(/\D/g, "").slice(1)}`}>{authorities.patientAdvice.phone}</a>,
              updSite: <a href={authorities.patientAdvice.url}>{authorities.patientAdvice.url.replace("https://", "")}</a>,
            }),
          )}
        />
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
