"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { useLiveContent } from "@/lib/live-content";
import { localizeJobs } from "@/lib/localize";
import JobList from "./JobList";

/** JobList with the jobs from /api/content.php (static build). */
export default function LiveJobList({ t, lang }) {
  const { status, jobs } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  return <JobList jobs={localizeJobs(jobs, lang)} t={t} lang={lang} />;
}
