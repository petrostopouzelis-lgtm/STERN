import { formatDate } from "@/lib/format-date";
import { href } from "@/lib/routes";
import EmptyState from "@/components/EmptyState/EmptyState";
import PostCard from "@/components/PostCard/PostCard";
import styles from "./page.module.css";

/** Job openings on the Careers page: the cards, or the empty state. t: { openings, by, button, kinds } (content/careers.js) */
export default function JobList({ jobs, t, lang }) {
  return (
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
                tag={{ label: t.kinds[job.kind], tone: job.kind === "internship" ? "light" : "brand" }}
                title={job.title}
                author={job.author && `${t.by} ${job.author}`}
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
  );
}
