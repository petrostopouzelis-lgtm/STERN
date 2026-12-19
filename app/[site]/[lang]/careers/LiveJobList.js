"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { useLiveContent } from "@/lib/live-content";
import { localizeOpenings } from "@/lib/localize";
import JobList from "./JobList";

/** JobList with the jobs from /api/content.php (static build). */
export default function LiveJobList({ t, lang }) {
  const { status, ...content } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  return <JobList jobs={localizeOpenings(content, lang)} t={t} lang={lang} />;
}
