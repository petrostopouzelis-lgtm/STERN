"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { slugFromAddress, useLiveContent } from "@/lib/live-content";
import { localizeCare, localizePosts, sidebarGroups } from "@/lib/localize";
import NotFoundContent from "../../NotFoundContent";
import CarePost from "./CarePost";

/** CarePost for the address's slug, from the live content (static build). s: sidebar text (content/sidebar.js) */
export default function LiveCarePost({ t, s, lang }) {
  const { status, news, care: items, servicePages } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  const care = localizeCare(items, lang);
  const slug = slugFromAddress();
  const index = care.findIndex((p) => p.slug === slug);
  if (index === -1 || !servicePages) return <NotFoundContent />;
  // the next two services, in card order (wrapping round)
  const others = [...care.slice(index + 1), ...care.slice(0, index)].slice(0, 2);
  return (
    <CarePost post={care[index]} others={others} groups={sidebarGroups(s, localizePosts(news, lang), care, lang)} t={t} sidebarTitle={s.title} lang={lang} />
  );
}
