import Image from "next/image";
import { href } from "@/lib/routes";
import Accordion from "@/components/Accordion/Accordion";
import Button from "@/components/Button/Button";
import Divider from "@/components/Divider/Divider";
import Logo from "@/components/Logo/Logo";
import Panel from "@/components/Panel/Panel";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import ProgressiveBlur, { blurLayers } from "@/components/ProgressiveBlur/ProgressiveBlur";
import styles from "./CareGuide.module.css";

/*
 * Page layout shared by "Care for myself" and "Care for a loved one"
 * (Figma "STERN Care For Myself Page" / "Care For A Loved One Page"): both
 * frames have the same sections, only text and photos differ.
 * Text: content/care.js.
 *
 * Figma progressive blurs (CSS blur = Figma radius / 2), all getting stronger
 * towards the text:
 */
const TEXT_BLUR = blurLayers(10, 24.7, 87.25); // intro text box, background blur 20
const INTRO_BLUR_WIDE = blurLayers(5.9, 60.8, 94.5); // intro photo, desktop/tablet (from the right)
const INTRO_BLUR_NARROW = blurLayers(5.9, 20, 69); // intro photo, mobile (from the top)
const START_BLUR_WIDE = blurLayers(6.95, 47, 100); // photo left of the text
const START_BLUR_NARROW = blurLayers(6.95, 50, 89);
const END_BLUR_WIDE = blurLayers(6.95, 28, 100); // photo right of the text
const END_BLUR_NARROW = blurLayers(6.95, 41, 93);

function PhotoPanel({ id, image, side, title, text, button, buttonHref, buttonAlign }) {
  const wide = side === "start" ? START_BLUR_WIDE : END_BLUR_WIDE;
  const narrow = side === "start" ? START_BLUR_NARROW : END_BLUR_NARROW;
  return (
    <Panel padding="none" className={`${styles.photoPanel} ${styles[side]}`}>
      <div className={styles.panelPhoto} aria-hidden="true">
        <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 394px" className={styles.panelImage} />
        <ProgressiveBlur angle={side === "start" ? "90deg" : "270deg"} layers={wide} className={styles.blurWide} />
        <ProgressiveBlur angle="180deg" layers={narrow} className={styles.blurNarrow} />
      </div>
      <div className={styles.panelText}>
        <h2 id={id} className={styles.panelTitle}>
          {title}
        </h2>
        <p className={styles.panelBody}>{text}</p>
        <div className={`${styles.panelActions} ${styles[buttonAlign]}`}>
          <Button href={buttonHref} size="secondary">
            {button}
          </Button>
        </div>
      </div>
    </Panel>
  );
}

export default function CareGuide({ t, lang, id, images, rightsRoute }) {
  return (
    <>
      {/* Intro: text over the left edge of the photo */}
      <section className={styles.intro} aria-labelledby={`${id}-title`}>
        <div className={styles.introText}>
          <ProgressiveBlur layers={TEXT_BLUR} />
          <div className={styles.introHead}>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
            <h1 id={`${id}-title`} className="title-secondary">
              {t.intro.title}
            </h1>
          </div>
          <p className={styles.introBody}>{t.intro.text}</p>
        </div>
        <div className={styles.introPhoto}>
          <Image src={images.intro} alt="" fill priority sizes="(max-width: 767px) 100vw, 60vw" className={styles.introImage} />
          <ProgressiveBlur angle="270deg" layers={INTRO_BLUR_WIDE} className={styles.blurWide} />
          <ProgressiveBlur angle="180deg" layers={INTRO_BLUR_NARROW} className={styles.blurNarrow} />
        </div>
      </section>

      {/* How we begin */}
      <section className={`container ${styles.begin}`} aria-labelledby={`${id}-begin`}>
        <div className={styles.beginHead}>
          <Logo variant="monogram" width={54} alt="" />
          <h2 id={`${id}-begin`} className="header-main">
            {t.begin.title}
          </h2>
        </div>
        <p className={styles.centeredText}>{t.begin.text}</p>
      </section>

      {/* Topics: two independent columns of accordions between dividers */}
      <div className={`container ${styles.topics}`}>
        <Divider solid />
        <div className={styles.topicColumns}>
          {t.topics.map((column, c) => (
            <div key={c} className={styles.topicColumn}>
              {column.map((topic) => (
                <Accordion key={topic.title} title={topic.title} className={styles.topic}>
                  <p>{topic.text}</p>
                </Accordion>
              ))}
            </div>
          ))}
        </div>
        <Divider solid />
      </div>

      {/* Privacy */}
      <section className={`container ${styles.privacy}`} aria-labelledby={`${id}-privacy`}>
        <h2 id={`${id}-privacy`} className={`header-main ${styles.privacyTitle}`}>
          {t.privacy.title}
        </h2>
        <p className={styles.centeredText}>{t.privacy.text}</p>
      </section>

      {/* Care level and care rights, on the grey band */}
      <div className={styles.panelsBand}>
        <div className={`container ${styles.panels}`}>
          <Divider className={styles.logoDivider}>
            <Logo variant="monogram" width={54} alt="" />
          </Divider>
          <PhotoPanel
            id={`${id}-care-level`}
            image={images.careLevel}
            side="start"
            title={t.careLevel.title}
            text={t.careLevel.text}
            button={t.careLevel.button}
            buttonHref={href("services", lang)}
            buttonAlign="alignStart"
          />
          <PhotoPanel
            id={`${id}-rights`}
            image={images.rights}
            side="end"
            title={t.rights.title}
            text={t.rights.text}
            button={t.rights.button}
            buttonHref={href(rightsRoute, lang)}
            buttonAlign="alignEnd"
          />
        </div>
      </div>

      <ConsultationBanner
        tone="light"
        className={styles.banner}
        image="/images/shared/consultation-banner.png"
        title={t.banner.title}
        text={t.banner.text}
        buttonLabel={t.banner.button}
        href={href("contact", lang)}
      />
    </>
  );
}
