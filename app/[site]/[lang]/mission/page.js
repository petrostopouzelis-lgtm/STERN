import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getMissionContent } from "@/content/mission";
import Divider from "@/components/Divider/Divider";
import Icon from "@/components/Icon/Icon";
import Logo from "@/components/Logo/Logo";
import Panel from "@/components/Panel/Panel";
import ScrollArea from "@/components/ScrollArea/ScrollArea";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import styles from "./page.module.css";

/* Mission page (Figma "STERN Mission Page - Standard PC"). Text: content/mission.js */

/* Desktop and tablet order (2 x 2). The mobile order is set in the CSS. */
const OVERVIEW = [
  { key: "generalCare", icon: "preventative-care" },
  { key: "mobileNursing", icon: "mobile-service" },
  { key: "homeCare", icon: "home" },
  { key: "careAdvice", icon: "consultation" },
];

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getMissionContent(lang), await getBrand());
  return pageMetadata({ route: "mission", lang, title: t.metaTitle, description: t.intro.text, image: "/images/mission/hands.png" });
}

export default async function MissionPage({ params }) {
  const { lang } = await params;
  const t = brandText(getMissionContent(lang), await getBrand());

  return (
    <>
      {/* Intro */}
      <section className={styles.intro} aria-labelledby="mission-title">
        <div className={styles.introText}>
          <div>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
            <h1 id="mission-title" className="title-secondary">
              {t.intro.title}
            </h1>
          </div>
          <div className={styles.introBody}>
            <p className="content-main">{t.intro.text}</p>
            <p className={`content-main ${styles.highlight}`}>{t.intro.highlight}</p>
          </div>
        </div>
        <div className={styles.hands}>
          <Image src="/images/mission/hands.png" alt="" fill sizes="100vw" className={styles.handsImage} />
        </div>
      </section>

      {/* Reliable nursing service */}
      <section className={`container ${styles.reliable}`} aria-labelledby="mission-reliable">
        <div className={styles.reliableTop}>
          <h2 id="mission-reliable" className={`header-main ${styles.centered}`}>
            {t.reliable.title}
          </h2>
          <p className={`${styles.lead} ${styles.centered}`}>{t.reliable.lead}</p>
          <ul className={styles.services}>
            {t.reliable.services.map((service) => (
              <li key={service} className={styles.service}>
                {service}
              </li>
            ))}
          </ul>
        </div>
        <Panel padding="medium" className={styles.panel}>
          <div className={styles.paragraphs}>
            {t.reliable.paragraphs.map((text) => (
              <p key={text.slice(0, 24)} className={`content-main ${styles.justified}`}>
                {text}
              </p>
            ))}
          </div>
          <p className={`content-main ${styles.highlight}`}>{t.reliable.highlight}</p>
        </Panel>
      </section>

      {/* A self-determined and dignified life */}
      <section className={`container ${styles.dignity}`} aria-labelledby="mission-dignity">
        <h2 id="mission-dignity" className={`header-main ${styles.dignityTitle}`}>
          {t.dignity.title}
        </h2>
        <div className={styles.dignityRow}>
          <div className={styles.dignityText}>
            <p className={`${styles.lead} ${styles.justified}`}>{t.dignity.lead}</p>
            <p className={`content-main ${styles.justified}`}>{t.dignity.text}</p>
          </div>
          <div className={styles.dignityImage}>
            <Image
              src="/images/mission/dignified-life.png"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 274px"
              className={styles.dignityPhoto}
            />
          </div>
        </div>
        <div className={styles.paragraphs}>
          {t.dignity.paragraphs.map((text) => (
            <p key={text.slice(0, 24)} className={`content-main ${styles.justified}`}>
              {text}
            </p>
          ))}
        </div>
      </section>

      {/* Support for a self-determined life: list in a scroll box, as in Figma */}
      <section className={`container ${styles.support}`} aria-labelledby="mission-support">
        <h2 id="mission-support" className={`title-secondary ${styles.centered}`}>
          {t.support.title}
        </h2>
        <ScrollArea className={styles.scrollBox} labelledBy="mission-support">
          <ul className={styles.values}>
            {t.support.items.map((item, i) => {
              const last = i === t.support.items.length - 1;
              return (
                <li key={item.title} className={`${styles.value} ${i % 2 ? styles.valueEnd : ""}`}>
                  <div className={styles.valueText}>
                    <h3 className={styles.valueTitle}>{item.title}</h3>
                    <p className={styles.valueBody}>{item.text}</p>
                  </div>
                  {!last && (
                    <div className={styles.valueRule}>
                      <Divider solid />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className={styles.finalRule}>
            <Divider solid />
          </div>
        </ScrollArea>
      </section>

      {/* Overview of the care services */}
      <section className={styles.overview} aria-labelledby="mission-overview">
        <div className={`container ${styles.overviewInner}`}>
          <div className={styles.overviewHead}>
            <Logo variant="monogram" color="white" width={54} alt="" />
            <h2 id="mission-overview" className={`title-secondary ${styles.overviewTitle}`}>
              {t.overview.title}
            </h2>
          </div>
          <ul className={styles.overviewGrid}>
            {OVERVIEW.map(({ key, icon }) => (
              <li key={key} className={`${styles.overviewItem} ${styles[key]}`}>
                <span className={styles.overviewIcon}>
                  <Icon name={icon} color="white" />
                </span>
                <h3 className={styles.overviewItemTitle}>{t.overview[key].title}</h3>
                <p className="content-main">{t.overview[key].text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultationBanner
        image="/images/shared/consultation-banner.png"
        title={t.consultation.title}
        text={t.consultation.text}
        buttonLabel={t.consultation.button}
        href={href("contact", lang)}
      />
    </>
  );
}
