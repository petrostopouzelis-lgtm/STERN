import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { partnersOf } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { getAboutContent } from "@/content/about";
import Button from "@/components/Button/Button";
import Divider from "@/components/Divider/Divider";
import Logo from "@/components/Logo/Logo";
import Panel from "@/components/Panel/Panel";
import LanguagesBox from "@/components/LanguagesBox/LanguagesBox";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import ProgressiveBlur, { blurLayers } from "@/components/ProgressiveBlur/ProgressiveBlur";
import styles from "./page.module.css";
import { features } from "@/config/features";

/* About page (Figma "STERN About Us Page - Standard PC"). Text: content/about.js */

/* Figma progressive blur on the intro photo (radius 11.8): sharp on the far side,
   blurred towards the text. Left on desktop/tablet, top on mobile. */
const PHOTO_BLUR_WIDE = blurLayers(5.9, 60.8, 94.5);
const PHOTO_BLUR_NARROW = blurLayers(5.9, 79.5, 93.6);

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getAboutContent(lang);
  return pageMetadata({ route: "about", lang, title: t.metaTitle, description: t.intro.title + " " + t.intro.text[0], image: "/images/about/team.jpg" });
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const t = getAboutContent(lang);
  const brand = await getBrand();
  const [left, right] = partnersOf(brand);
  const qualityReport = brand.documents?.qualityReport || href("contact", lang);

  return (
    <>
      {/* Intro: text over the left edge of the photo */}
      <section className={styles.intro} aria-labelledby="about-title">
        <div className={styles.introText}>
          <div>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
            <h1 id="about-title" className="title-secondary">
              {t.intro.title}
            </h1>
          </div>
          <div className={styles.introBody}>
            {t.intro.text.map((paragraph) => (
              <p key={paragraph.slice(0, 20)} className="content-main">
                {paragraph}
              </p>
            ))}
            <p className={`content-main ${styles.quote}`}>{t.intro.quote}</p>
            <p className={`content-main ${styles.urgent}`}>
              {t.intro.urgent}{" "}
              <a href={brand.contact.emergency.href} className={styles.urgentNumber}>
                {brand.contact.emergency.label}
              </a>
              {t.intro.urgentEnd}
            </p>
          </div>
        </div>
        <div className={styles.introPhoto}>
          <Image
            src="/images/about/building.png"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 100vw, 60vw"
            className={styles.introImage}
          />
          <ProgressiveBlur angle="270deg" layers={PHOTO_BLUR_WIDE} className={styles.blurWide} />
          <ProgressiveBlur angle="0deg" layers={PHOTO_BLUR_NARROW} className={styles.blurNarrow} />
        </div>
      </section>

      {/* Mission & promise, hands photo, values */}
      <section className={styles.promise}>
        <div className={`container ${styles.promiseBlock}`}>
          <h2 className="title-secondary">{t.promise.title}</h2>
          <ul className={styles.pointerList}>
            {t.promise.items.map((item) => (
              <li key={item.slice(0, 20)} className={styles.pointerItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.promisePhoto} aria-hidden="true">
          <Image src="/images/about/hands.webp" alt="" width={2000} height={486} sizes="100vw" className={styles.promiseImage} />
        </div>
        <div className={`container ${styles.valuesBlock}`}>
          <h2 className="title-secondary">{t.values.title}</h2>
          <div className={styles.valuesText}>
            <p className={styles.valuesLead}>{t.values.lead}</p>
            <p className="content-main">{t.values.text}</p>
          </div>
        </div>
      </section>
      <div className={styles.missionLinkBand}>
        <div className={`container ${styles.missionLink}`}>
          <Button href={href("mission", lang)}>{t.values.button}</Button>
        </div>
      </div>

      {/* How we care */}
      <section className={styles.howBand} aria-labelledby="about-how">
        <div className="container">
          <Panel padding="none" className={styles.howPanel}>
            <div className={styles.howPhoto} aria-hidden="true">
              <Image src="/images/about/how-we-care.png" alt="" fill sizes="(max-width: 1199px) 100vw, 1000px" className={styles.howImage} />
            </div>
            <div className={styles.howContent}>
              <div className={styles.howHead}>
                <Logo variant="monogram" width={54} alt="" />
                <h2 id="about-how" className="title-secondary">
                  {t.howWeCare.title}
                </h2>
              </div>

              <div className={styles.howGroup}>
                <h3 className={`header-main ${styles.howSubtitle}`}>{t.howWeCare.expectTitle}</h3>
                <ol className={styles.steps}>
                  {t.howWeCare.steps.map((step) => (
                    <li key={step.title} className={styles.step}>
                      <p className={styles.stepTitle}>{step.title}</p>
                      {step.text.map((text) => (
                        <p key={text.slice(0, 20)} className={styles.stepText}>
                          {text}
                        </p>
                      ))}
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.qualityGroup}>
                <div className={styles.howGroup}>
                  <h3 className={`header-main ${styles.howSubtitle}`}>{t.howWeCare.qualityTitle}</h3>
                  <p className={`content-main ${styles.qualityText}`}>{t.howWeCare.qualityText}</p>
                  <ul className={styles.qualityItems}>
                    {t.howWeCare.qualityItems.map((item) => (
                      <li key={item.title} className={styles.qualityItem}>
                        <p className={styles.qualityTitle}>{item.title}</p>
                        <p className={styles.qualityItemText}>{item.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button href={qualityReport} fullWidth>
                  {t.howWeCare.button}
                </Button>
              </div>
            </div>
          </Panel>
        </div>
      </section>

      {/* Languages */}
      <section className={styles.languagesBand} aria-labelledby="about-languages">
        <div className={`container ${styles.languages}`}>
          <div className={styles.languagesText}>
            <h2 id="about-languages" className="title-secondary">
              {t.languages.title}
            </h2>
            <p className={`content-main ${styles.justified}`}>{t.languages.text}</p>
          </div>
          <LanguagesBox className={styles.languagesBox} />
        </div>
      </section>

      {/* Team (hidden for now) + where we care, on the green-to-cream gradient */}
      <div className={features.team ? styles.gradientBand : `${styles.gradientBand} ${styles.noTeam}`}>
        {/* Hidden until the team page exists: config/features.js */}
        {features.team && (
          <section className={`container ${styles.team}`} aria-labelledby="about-team">
            <div className={styles.teamPhoto}>
              <Image src="/images/about/team.jpg" alt="" fill sizes="(max-width: 1199px) 100vw, 556px" className={styles.teamImage} />
            </div>
            <div className={styles.teamText}>
              <div className={styles.teamCopy}>
                <h2 id="about-team" className={styles.teamTitle}>
                  {t.team.title}
                </h2>
                <p className={`content-main ${styles.justified}`}>{t.team.text}</p>
              </div>
              <Button href={href("team", lang)} variant="outline-light" className={styles.teamButton}>
                {t.team.button}
              </Button>
            </div>
          </section>
        )}

        <section className={`container ${styles.where}`} aria-labelledby="about-where">
          <Divider className={styles.logoDivider}>
            <Logo brand={left} variant="monogram" width={45} alt="" className={styles.partnerLogo} />
            <Logo variant="monogram" width={54} alt="" className={styles.sternLogo} />
            <Logo brand={right} variant="monogram" width={45} alt="" className={styles.partnerLogo} />
          </Divider>
          <div className={styles.whereBody}>
            <h2 id="about-where" className="title-secondary">
              {t.where.title}
            </h2>
            <p className={`content-main ${styles.whereText}`}>{t.where.text}</p>
            <Button href={href("locations", lang)} className={styles.whereButton}>
              {t.where.button}
            </Button>
          </div>
        </section>
      </div>

      <ConsultationBanner
        tone="light"
        image="/images/shared/consultation-banner.png"
        title={t.consultation.title}
        text={t.consultation.text}
        buttonLabel={t.consultation.button}
        href={href("contact", lang)}
      />
    </>
  );
}
