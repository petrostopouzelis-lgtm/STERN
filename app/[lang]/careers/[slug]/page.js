import Image from "next/image";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { getCareersContent, getJob, getJobs, jobs } from "@/content/careers";
import { formatDate } from "@/content/news";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import Button from "@/components/Button/Button";
import Icon from "@/components/Icon/Icon";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import styles from "./page.module.css";

/* Job post (Figma "STERN career post"). Text: content/careers.js */

/* Every job is prerendered (generateStaticParams); the dev-only instant-navigation
   check is switched off as on the news post (see README). */
export const instant = false;

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const job = getJob(slug, lang);
  return job ? { title: job.title, description: job.excerpt } : {};
}

export default async function CareerPostPage({ params }) {
  const { lang, slug } = await params;
  const job = getJob(slug, lang);
  if (!job) notFound();

  const t = getCareersContent(lang);
  const s = getSidebarContent(lang);
  const jobLinks = getJobs(lang).map((j) => ({ label: j.title, href: href("careers", lang, j.slug) }));
  const c = job.contact;

  return (
    <article className={styles.article} aria-labelledby="job-title">
      <header className={`container ${styles.head}`}>
        <div className={styles.photo}>
          <Image src={job.image} alt="" fill priority sizes="(max-width: 767px) 100vw, 350px" className={styles.image} />
        </div>
        <div className={styles.headText}>
          <p className={`header-secondary ${styles.eyebrow}`}>{t.post.eyebrow}</p>
          <h1 id="job-title" className="title-secondary">
            {job.title}
          </h1>
          <p className={styles.lead}>{job.excerpt}</p>
          <p className={styles.meta}>
            <span>
              {t.by} {job.author}
            </span>
            <Icon name="dot" />
            <time dateTime={job.date}>{formatDate(job.date, lang)}</time>
          </p>
        </div>
      </header>

      <div className={`container ${styles.main}`}>
        <div className={styles.content}>
          {job.body && (
            <div className={styles.body}>
              {job.body.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {job.body.sections.map((section) => (
                <section key={section.title} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{section.title}</h2>
                  <ul className={styles.list}>
                    {section.items.map((item) => (
                      <li key={item.slice(0, 40)}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
              {c && (
                <address className={styles.contact}>
                  {t.post.contactTitle}
                  <br />
                  {c.name}
                  <br />
                  {c.company}
                  <br />
                  {c.street}
                  <br />
                  {c.city}
                  <br />
                  {t.post.mobile} <a href={c.mobile.href}>{c.mobile.label}</a>
                  <br />
                  {t.post.email} <a href={`mailto:${c.email}`}>{c.email}</a>
                </address>
              )}
            </div>
          )}
          <div>
            <Button href={`${href("careers", lang)}#apply`}>{t.post.apply}</Button>
          </div>
        </div>

        <div className={styles.aside}>
          <PostSidebar title={t.post.jobsTitle} groups={[{ links: jobLinks }]} collapsible={false} className={styles.sidebar} />
          <PostSidebar title={s.title} groups={getSidebarGroups(lang)} open={false} className={styles.sidebar} />
        </div>
      </div>
    </article>
  );
}
