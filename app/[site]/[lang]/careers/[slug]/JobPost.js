import Image from "next/image";
import { formatDate } from "@/lib/format-date";
import { href } from "@/lib/routes";
import Button from "@/components/Button/Button";
import Icon from "@/components/Icon/Icon";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import RichText from "@/components/RichText/RichText";
import Tag from "@/components/Tag/Tag";
import styles from "./page.module.css";

/**
 * A job post (Figma "STERN career post").
 *   job: in one language (lib/localize.js); jobLinks: all jobs; groups: the sidebar's links
 *   company: { name, street, city } of this site, shown with the job's contact person
 *   t: { post, by, kinds } (content/careers.js)
 */
export default function JobPost({ job, jobLinks, groups, company, t, sidebarTitle, lang }) {
  // the contact person is the job's; company and address are this site's company
  const c = job.contact && { ...job.contact, company: company.name, street: company.street, city: company.city };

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
          <div>
            <Tag tone={job.kind === "internship" ? "light" : "brand"}>{t.kinds[job.kind]}</Tag>
          </div>
          <p className={styles.lead}>{job.excerpt}</p>
          <p className={styles.meta}>
            {job.author && (
              <>
                <span>
                  {t.by} {job.author}
                </span>
                <Icon name="dot" />
              </>
            )}
            <time dateTime={job.date}>{formatDate(job.date, lang)}</time>
          </p>
        </div>
      </header>

      <div className={`container ${styles.main}`}>
        <div className={styles.content}>
          {job.body && (
            <div className={styles.body}>
              <RichText text={job.body} variant="job" />
              {c && (
                <address className={styles.contact}>
                  {t.post.contactTitle}
                  {c.name && (
                    <>
                      <br />
                      {c.name}
                    </>
                  )}
                  <br />
                  {c.company}
                  <br />
                  {c.street}
                  <br />
                  {c.city}
                  {c.mobile && (
                    <>
                      <br />
                      {t.post.mobile} <a href={c.mobile.href}>{c.mobile.label}</a>
                    </>
                  )}
                  {c.email && (
                    <>
                      <br />
                      {t.post.email} <a href={`mailto:${c.email}`}>{c.email}</a>
                    </>
                  )}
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
          <PostSidebar title={sidebarTitle} groups={groups} open={false} className={styles.sidebar} />
        </div>
      </div>
    </article>
  );
}
