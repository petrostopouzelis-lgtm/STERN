"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { slugFromAddress, useLiveContent } from "@/lib/live-content";
import { localizeCareLinks, localizeOpenings, localizePosts, sidebarGroups } from "@/lib/localize";
import { href } from "@/lib/routes";
import NotFoundContent from "../../NotFoundContent";
import JobPost from "./JobPost";

/** JobPost for the address's slug, from the live content (static build). s: sidebar text (content/sidebar.js) */
export default function LiveJobPost({ company, t, s, lang }) {
  const { status, news, jobs: jobItems, internships, care, servicePages } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  const jobs = localizeOpenings({ jobs: jobItems, internships }, lang);
  const slug = slugFromAddress();
  const job = jobs.find((j) => j.slug === slug);
  if (!job) return <NotFoundContent />;
  return (
    <JobPost
      job={job}
      jobLinks={jobs.map((j) => ({ label: j.title, href: href("careers", lang, j.slug) }))}
      groups={sidebarGroups(s, localizePosts(news, lang), localizeCareLinks({ care, servicePages }, lang), lang)}
      company={company}
      t={t}
      sidebarTitle={s.title}
      lang={lang}
    />
  );
}
