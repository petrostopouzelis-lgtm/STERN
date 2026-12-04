import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getServicesContent } from "@/content/services";
import { getCarePosts } from "@/content/care-posts";
import Hero from "@/components/Hero/Hero";
import Logo from "@/components/Logo/Logo";
import Panel from "@/components/Panel/Panel";
import ServiceCard from "@/components/ServiceCard/ServiceCard";
import CareRightsCard from "@/components/CareRightsCard/CareRightsCard";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import styles from "./page.module.css";

/* Services page (Figma "STERN Services Page - Standard PC"). Text: content/services.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getServicesContent(lang);
  return pageMetadata({ route: "services", lang, title: t.metaTitle, description: t.hero.text, image: "/images/services/hero.png" });
}

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const t = getServicesContent(lang);
  /* the six care service posts (edited in /admin), in Figma order */
  const posts = await getCarePosts(lang);

  return (
    <>
      <Hero variant="page" image="/images/services/hero.png" title={[t.hero.title]} text={t.hero.text} className={styles.hero} />

      {/* How we care: the six services in a fixed-height scroll box, as in Figma.
          Each card shows its post's title and summary and links to the post;
          the icon side alternates (left, right, left …). */}
      <section className={`container ${styles.howWeCare}`} aria-labelledby="services-how">
        <div className={styles.head}>
          <Logo variant="monogram" width={54} alt="" />
          <h2 id="services-how" className="title-secondary">
            {t.howWeCare.title}
          </h2>
          <p className={styles.lead}>{t.howWeCare.lead}</p>
        </div>
        {/* Scrollable, so it must be reachable with the keyboard (tabIndex) and named (region) */}
        <div className={styles.scrollBox} tabIndex={0} role="region" aria-labelledby="services-how">
          <ul className={styles.cards}>
            {posts.map((post, i) => (
              <li key={post.slug}>
                <ServiceCard
                  id={`service-${post.icon}`}
                  icon={post.icon}
                  title={post.title}
                  text={post.excerpt}
                  buttonLabel={t.howWeCare.button}
                  href={href("services", lang, post.slug)}
                  iconSide={i % 2 ? "end" : "start"}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Consultation and care rights */}
      <section className={styles.consultationBand} aria-labelledby="services-consultation">
        <div className="container">
          <Panel padding="none" className={styles.consultation}>
            <div className={styles.consultationPhoto} aria-hidden="true">
              <Image src="/images/services/consultation.png" alt="" fill sizes="(max-width: 1199px) 100vw, 1152px" className={styles.consultationImage} />
            </div>
            <div className={styles.consultationContent}>
              <div className={styles.consultationHead}>
                <Logo variant="monogram" width={54} alt="" className={styles.consultationLogo} />
                <h2 id="services-consultation" className="title-secondary">
                  {t.consultation.title}
                </h2>
              </div>
              <p className={`content-main ${styles.consultationText}`}>{t.consultation.text}</p>
              <div className={styles.rights}>
                <h3 className="header-secondary">{t.consultation.rightsTitle}</h3>
                <p className="content-main">{t.consultation.rightsText}</p>
              </div>
              <div className={styles.rightsCards}>
                <CareRightsCard
                  tone="pale"
                  icon="additional-services"
                  title={t.consultation.careTaker}
                  buttonLabel={t.consultation.rightsButton}
                  href={href("careTakerRights", lang)}
                />
                <CareRightsCard
                  tone="blue"
                  icon="treatment-care"
                  title={t.consultation.careReceiver}
                  buttonLabel={t.consultation.rightsButton}
                  href={href("careReceiverRights", lang)}
                />
              </div>
            </div>
          </Panel>
        </div>
      </section>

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
