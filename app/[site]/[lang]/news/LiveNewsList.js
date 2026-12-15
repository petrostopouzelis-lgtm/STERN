"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { useLiveContent } from "@/lib/live-content";
import { localizePosts } from "@/lib/localize";
import NewsList from "./NewsList";

/** NewsList with the posts from /api/content.php (static build). */
export default function LiveNewsList({ t, lang }) {
  const { status, news } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  return <NewsList posts={localizePosts(news, lang)} t={t} lang={lang} />;
}
