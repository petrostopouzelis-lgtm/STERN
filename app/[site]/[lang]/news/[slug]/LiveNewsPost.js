"use client";

import LivePlaceholder from "@/components/LivePlaceholder/LivePlaceholder";
import { slugFromAddress, useLiveContent } from "@/lib/live-content";
import { localizeCareLinks, localizePosts, sidebarGroups } from "@/lib/localize";
import NotFoundContent from "../../NotFoundContent";
import NewsPost from "./NewsPost";

/** NewsPost for the address's slug, from the live content (static build). s: sidebar text (content/sidebar.js) */
export default function LiveNewsPost({ t, s, lang }) {
  const { status, news, care, servicePages } = useLiveContent();
  if (status === "loading") return <LivePlaceholder />;
  const posts = localizePosts(news, lang);
  const slug = slugFromAddress();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFoundContent />;
  return (
    <NewsPost
      post={post}
      others={posts.filter((p) => p !== post)}
      groups={sidebarGroups(s, posts, localizeCareLinks({ care, servicePages }, lang), lang)}
      t={t}
      sidebarTitle={s.title}
      lang={lang}
    />
  );
}
