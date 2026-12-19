import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { isStaticExport } from "@/lib/static-export";
import { getCareersContent, getJobs } from "@/content/careers";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import Button from "@/components/Button/Button";
import Benefits from "./Benefits";
import JobList from "./JobList";
import LiveJobList from "./LiveJobList";
import TrainingCards from "./TrainingCards";
import styles from "./page.module.css";
import { features } from "@/config/features";

/* Careers page (Figma "STERN Careers"). Text and jobs: content/careers.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getCareersContent(lang), await getBrand());
  return pageMetadata({ route: "careers", lang, title: t.metaTitle, description: t.intro.text, image: "/images/careers/team.jpg" });
}

export default async function CareersPage({ params }) {
  const { lang } = await params;
  const t = brandText(getCareersContent(lang), await getBrand());
  const list = { openings: t.openings, by: t.by, button: t.button, kinds: t.kinds };

  return (
    <>
      {/* Intro: team photo beside the text */}
      <section className={styles.intro} aria-labelledby="careers-title">
        <div className={`container ${styles.introInner}`}>
          <div className={styles.photo}>
            <Image src="/images/careers/team.jpg" alt="" fill priority sizes="(max-width: 767px) 100vw, 50vw" className={styles.image} />
          </div>
          <div className={styles.introText}>
            <div className={styles.introHead}>
              <div>
                <p className={`header-secondary ${styles.eyebrow}`}>{t.intro.eyebrow}</p>
                <h1 id="careers-title" className={`title-main ${styles.title}`}>
                  {t.intro.title}
                </h1>
              </div>
              <p className={styles.introBody}>{t.intro.text}</p>
            </div>
            {/* Hidden until the team page exists: config/features.js */}
            {features.team && (
              <div>
                <Button href={href("team", lang)} className={styles.teamButton}>
                  {t.intro.button}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Job openings */}
      {isStaticExport ? <LiveJobList t={list} lang={lang} /> : <JobList jobs={await getJobs(lang)} t={list} lang={lang} />}

      {/* Benefits and the two trainings compared (not in Figma) */}
      <section className={`container ${styles.openings}`} aria-labelledby="careers-benefits">
        <h2 id="careers-benefits" className="title-secondary">
          {t.benefits.title}
        </h2>
        <Benefits items={t.benefits.items} />
      </section>
      <section className={`container ${styles.openings}`} aria-labelledby="careers-training">
        <div className={styles.sectionHead}>
          <h2 id="careers-training" className="title-secondary">
            {t.training.title}
          </h2>
          <p className={styles.justified}>{t.training.text}</p>
        </div>
        <TrainingCards columns={t.training.columns} rows={t.training.rows} />
        <h3 className="header-main">{t.training.benefitsTitle}</h3>
        <Benefits items={t.training.benefits} />
      </section>

      {/* Application */}
      <section id="apply" className={`container ${styles.apply}`} aria-labelledby="careers-apply">
        <div className={styles.applyHead}>
          <h2 id="careers-apply" className="title-secondary">
            {t.apply.title}
          </h2>
          <div className={styles.how}>
            <h3 className="header-secondary">{t.apply.howTitle}</h3>
            <div className={styles.howText}>
              {t.apply.howText.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
        <ApplicationForm t={t.apply.form} privacyHref={href("privacy", lang)} />
      </section>
    </>
  );
}
