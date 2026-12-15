"use client";

import PostSidebar from "@/components/PostSidebar/PostSidebar";
import { useLiveContent } from "@/lib/live-content";
import { localizeCare, localizePosts, sidebarGroups } from "@/lib/localize";

/**
 * "Other Posts" box with the links from /api/content.php (static build).
 *   s: its text (content/sidebar.js); initial: the groups known while building
 */
export default function LiveSidebar({ s, initial, lang, ...props }) {
  const { status, news, care } = useLiveContent();
  const groups = status === "ready" ? sidebarGroups(s, localizePosts(news, lang), localizeCare(care, lang), lang) : initial;
  return <PostSidebar title={s.title} groups={groups} {...props} />;
}
