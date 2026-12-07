import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Image from "next/image";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getCareersContent, getJobs } from "@/content/careers";
import { formatDate } from "@/content/news";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import Button from "@/components/Button/Button";
import PostCard from "@/components/PostCard/PostCard";
import EmptyState from "@/components/EmptyState/EmptyState";
import styles from "./page.module.css";

/* Careers page (Figma "STERN Careers"). Text and jobs: content/careers.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getCareersContent(lang), await getBrand());
  return pageMetadata({ route: "careers", lang, title: t.metaTitle, description: t.intro.text, image: "/images/careers/team.jpg" });
}

export default async function CareersPage({ params }) {
  const { lang } = await params;
  const t = brandText(getCareersContent(lang), await getBrand());
  const jobs = await getJobs(lang);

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
            <div>
              <Button href={href("team", lang)} className={styles.teamButton}>
                {t.intro.button}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Job openings */}
      <section className={`container ${styles.openings}`} aria-labelledby="careers-openings">
        <div className={styles.sectionHead}>
          <h2 id="careers-openings" className="title-secondary">
            {t.openings.title}
          </h2>
          {jobs.length > 0 && <p className={styles.justified}>{t.openings.text}</p>}
        </div>
        {jobs.length === 0 && (
          <EmptyState
            icon="consultation"
            headingLevel="h3"
            title={t.openings.empty.title}
            text={t.openings.empty.text}
            button={{ label: t.openings.empty.button, href: "#apply" }}
          />
        )}
        {jobs.length > 0 && (
          <ul className={styles.jobs}>
            {jobs.map((job) => (
              <li key={job.slug}>
                <PostCard
                  layout="split"
                  id={`job-${job.slug}`}
                  headingLevel="h3"
                  image={job.image}
                  title={job.title}
                  author={`${t.by} ${job.author}`}
                  date={formatDate(job.date, lang)}
                  dateTime={job.date}
                  excerpt={job.excerpt}
                  href={href("careers", lang, job.slug)}
                  buttonLabel={t.button}
                />
              </li>
            ))}
          </ul>
        )}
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
