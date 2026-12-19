import { brandText } from "@/config/brands";
import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { organizationLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getBrand } from "@/lib/brand";
import { getContactContent } from "@/content/contact";
import Button from "@/components/Button/Button";
import ContactForm from "@/components/ContactForm/ContactForm";
import ContactInfo from "@/components/ContactInfo/ContactInfo";
import Divider from "@/components/Divider/Divider";
import Icon from "@/components/Icon/Icon";
import Logo from "@/components/Logo/Logo";
import styles from "./page.module.css";

/* Contact page (Figma "STERN Contact Us Page"). Text: content/contact.js,
   address and numbers: config/brands.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getContactContent(lang), await getBrand());
  return pageMetadata({ route: "contact", lang, title: t.metaTitle, description: t.intro.text, image: "/images/contact/hero.png" });
}

function LinkCard({ id, image, imageFit, title, text, button, buttonShort, buttonHref, spread = false }) {
  return (
    <li className={`${styles.card} ${spread ? styles.spread : ""}`}>
      <div className={`${styles.cardPhoto} ${styles[imageFit]}`} aria-hidden="true">
        <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 50vw" className={styles.cardImage} />
      </div>
      <div className={styles.cardContent}>
        <h2 id={id} className={styles.cardTitle}>
          {title}
        </h2>
        <p className={styles.cardText}>{text}</p>
        <Button href={buttonHref} fullWidth aria-describedby={id}>
          {buttonShort ? (
            <>
              <span className={styles.wideLabel}>{button}</span>
              <span className={styles.shortLabel}>{buttonShort}</span>
            </>
          ) : (
            button
          )}
        </Button>
      </div>
    </li>
  );
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const t = brandText(getContactContent(lang), await getBrand());
  const c = (await getBrand()).contact;

  return (
    <>
      <JsonLd data={organizationLd(lang)} />
      {/* Intro over a blurred photo: text and emergency number beside the contact box */}
      <section className={styles.hero} aria-labelledby="contact-title">
        <Image src="/images/contact/hero.png" alt="" fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <div>
              <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
              <h1 id="contact-title" className="title-secondary">
                {t.intro.title}
              </h1>
            </div>
            <p className={styles.heroBody}>{t.intro.text}</p>
            <a href={c.emergency.href} className={styles.emergency}>
              <span className={styles.emergencyIcon}>
                <Icon name="phone" color="current" width="100%" height="100%" />
              </span>
              <span className={styles.emergencyText}>
                <span className={styles.emergencyLabel}>{t.intro.emergency}</span>{" "}
                <strong>{c.emergency.label}</strong>
              </span>
            </a>
          </div>

          <address className={styles.contactBox}>
            <ContactInfo type="location" tone="white">
              {c.street},<br className={styles.addressBreak} /> {c.city}
            </ContactInfo>
            <ContactInfo type="email" tone="white" breakLabel label={t.labels.email} href={`mailto:${c.email}`}>
              {c.email}
            </ContactInfo>
            <ContactInfo type="phone" tone="white" breakLabel label={t.labels.phone} href={c.phone.href}>
              {c.phone.label}
            </ContactInfo>
            {c.phone2 && (
              <ContactInfo type="phone" tone="white" breakLabel label={t.labels.phone} href={c.phone2.href}>
                {c.phone2.label}
              </ContactInfo>
            )}
            <ContactInfo type="fax" tone="white" breakLabel label={t.labels.fax}>
              {c.fax}
            </ContactInfo>
            {c.mobile && (
              <ContactInfo type="phone" tone="white" breakLabel label={t.labels.mobile} href={c.mobile.href}>
                {c.mobile.label}
              </ContactInfo>
            )}
          </address>
        </div>
      </section>

      {/* Contact form */}
      <section className={`container ${styles.message}`} aria-labelledby="contact-form-title">
        <div className={styles.messageHead}>
          <h2 id="contact-form-title" className="title-secondary">
            {t.form.title}
          </h2>
          <p className={styles.messageText}>{t.form.text}</p>
        </div>
        <ContactForm t={t.form} privacyHref={href("privacy", lang)} />
      </section>

      {/* Careers and Locations cards on the grey band */}
      <div className={styles.cardsBand}>
        <div className={`container ${styles.cardsInner}`}>
          <Divider className={styles.logoDivider}>
            <Logo variant="monogram" width={54} alt="" />
          </Divider>
          <ul className={styles.cards}>
            <LinkCard
              id="contact-careers"
              image="/images/contact/card-careers.png"
              imageFit="coverBottom"
              title={t.cards.careers.title}
              text={t.cards.careers.text}
              button={t.cards.careers.button}
              buttonHref={href("careers", lang)}
            />
            <LinkCard
              id="contact-locations"
              image="/images/contact/card-locations.png"
              imageFit="contain"
              title={t.cards.locations.title}
              text={t.cards.locations.text}
              button={t.cards.locations.button}
              buttonShort={t.cards.locations.buttonShort}
              spread
              buttonHref={href("locations", lang)}
            />
          </ul>
        </div>
      </div>
    </>
  );
}
