import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Image from "next/image";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { jobPostingLd, breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getCareersContent, getJob, getJobs, getJobSlugs } from "@/content/careers";
import { formatDate } from "@/content/news";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import Button from "@/components/Button/Button";
import Icon from "@/components/Icon/Icon";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import RichText from "@/components/RichText/RichText";
import { richTextHtml } from "@/lib/rich-text";
import styles from "./page.module.css";

/* Job post (Figma "STERN career post"). Text: content/careers.js */

/* Every job is prerendered (generateStaticParams); the dev-only instant-navigation
   check is switched off as on the news post (see README). */
export const instant = false;

export async function generateStaticParams() {
  const slugs = (await getJobSlugs()).map(({ slug }) => ({ slug }));
  // at least one entry is needed for the build; an unknown slug shows the 404 page
  return slugs.length ? slugs : [{ slug: "none" }];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const job = await getJob(slug, lang);
  return job ? pageMetadata({ route: "careers", rest: slug, lang, title: job.title, description: job.excerpt, image: job.image }) : {};
}

/* Job text as simple HTML for the JobPosting data (escaped) */
const jobDescriptionHtml = (job) => richTextHtml(job.body || job.excerpt);

export default async function CareerPostPage({ params }) {
  const { lang, slug } = await params;
  const job = await getJob(slug, lang);
  if (!job) notFound();

  const brand = await getBrand();
  const t = brandText(getCareersContent(lang), brand);
  const s = getSidebarContent(lang);
  const jobLinks = (await getJobs(lang)).map((j) => ({ label: j.title, href: href("careers", lang, j.slug) }));
  // the contact person is the job's; company and address are this site's company
  const c = job.contact && {
    ...job.contact,
    company: (lang === "en" && brand.companyNameEn) || brand.companyName,
    street: brand.contact.street,
    city: brand.contact.city,
  };

  const url = href("careers", lang, slug);

  return (
    <article className={styles.article} aria-labelledby="job-title">
      <JsonLd
        data={[
          jobPostingLd({ url, title: job.title, description: jobDescriptionHtml(job), date: job.date }),
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
            { name: t.metaTitle, path: href("careers", lang) },
            { name: job.title, path: url },
          ]),
        ]}
      />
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
          <PostSidebar title={s.title} groups={await getSidebarGroups(lang)} open={false} className={styles.sidebar} />
        </div>
      </div>
    </article>
  );
}
