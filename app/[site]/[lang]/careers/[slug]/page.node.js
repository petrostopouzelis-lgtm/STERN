import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { jobPostingLd, breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getCareersContent, getJob, getJobs, getJobSlugs } from "@/content/careers";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import { richTextHtml } from "@/lib/rich-text";
import JobPost from "./JobPost";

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
  const url = href("careers", lang, slug);

  return (
    <>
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
      <JobPost
        job={job}
        jobLinks={jobLinks}
        groups={await getSidebarGroups(lang)}
        company={{ name: (lang === "en" && brand.companyNameEn) || brand.companyName, street: brand.contact.street, city: brand.contact.city }}
        t={{ post: t.post, by: t.by, kinds: t.kinds }}
        sidebarTitle={s.title}
        lang={lang}
      />
    </>
  );
}
