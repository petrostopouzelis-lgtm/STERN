import Image from "next/image";
import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { isStaticExport } from "@/lib/static-export";
import { getServicesContent } from "@/content/services";
import { getCarePosts, servicePagesOpen } from "@/content/care-posts";
import Accordion from "@/components/Accordion/Accordion";
import Hero from "@/components/Hero/Hero";
import Logo from "@/components/Logo/Logo";
import Panel from "@/components/Panel/Panel";
import ScrollArea from "@/components/ScrollArea/ScrollArea";
import CareRightsCard from "@/components/CareRightsCard/CareRightsCard";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import LiveServiceCards from "./LiveServiceCards";
import ServiceCards from "./ServiceCards";
import styles from "./page.module.css";

/* Services page (Figma "STERN Services Page - Standard PC"). Text: content/services.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getServicesContent(lang), await getBrand());
  return pageMetadata({ route: "services", lang, title: t.metaTitle, description: t.hero.text, image: "/images/services/hero.png" });
}

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const t = brandText(getServicesContent(lang), await getBrand());
  /* the care service posts (edited in /admin), in Figma order */
  const posts = await getCarePosts(lang);

  return (
    <>
      <Hero variant="page" image="/images/services/hero.png" title={[t.hero.title]} lead={t.hero.lead} text={t.hero.text} className={styles.hero} />

      {/* How we care: the services in a fixed-height scroll box, as in Figma.
          Each card shows its post's title and summary and, while the service
          pages are switched on (/admin/care), links to the post;
          the icon side alternates (left, right, left …). */}
      <section className={`container ${styles.howWeCare}`} aria-labelledby="services-how">
        <div className={styles.head}>
          <Logo variant="monogram" width={54} alt="" />
          <h2 id="services-how" className="title-secondary">
            {t.howWeCare.title}
          </h2>
          <p className={styles.lead}>{t.howWeCare.lead}</p>
        </div>
        <ScrollArea className={styles.scrollBox} labelledBy="services-how">
          {isStaticExport ? (
            <LiveServiceCards initial={posts} button={t.howWeCare.button} lang={lang} />
          ) : (
            <ServiceCards posts={posts} button={t.howWeCare.button} linked={await servicePagesOpen()} lang={lang} />
          )}
        </ScrollArea>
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
                <p className={styles.lead}>{t.consultation.lead}</p>
              </div>
              <div className={styles.consultationText}>
                {t.consultation.text.map((text) => (
                  <p key={text.slice(0, 20)} className="content-main">
                    {text}
                  </p>
                ))}
              </div>
              {/* not in Figma: the client's three kinds of counselling, as the care pages' accordions */}
              <ul className={styles.topics}>
                {t.consultation.topics.map((topic) => (
                  <li key={topic.title}>
                    <Accordion title={topic.title} headingLevel={3} className={styles.topic}>
                      <p>{topic.text}</p>
                    </Accordion>
                  </li>
                ))}
              </ul>
              <div className={styles.rights}>
                <h3 className="header-secondary">{t.consultation.rightsTitle}</h3>
                <p className="content-main">{t.consultation.rightsText}</p>
              </div>
              <div className={styles.rightsCards}>
                <CareRightsCard
                  tone="pale"
                  icon="additional-services"
                  title={t.consultation.careTaker}
                  text={t.consultation.careTakerText}
                  buttonLabel={t.consultation.rightsButton}
                  href={href("careTakerRights", lang)}
                />
                <CareRightsCard
                  tone="blue"
                  icon="treatment-care"
                  title={t.consultation.careReceiver}
                  text={t.consultation.careReceiverText}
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
