"use client";

import PostSidebar from "@/components/PostSidebar/PostSidebar";
import { useLiveContent } from "@/lib/live-content";
import { localizeCareLinks, localizePosts, sidebarGroups } from "@/lib/localize";

/**
 * "Other Posts" box with the links from /api/content.php (static build).
 *   s: its text (content/sidebar.js); initial: the groups known while building
 */
export default function LiveSidebar({ s, initial, lang, ...props }) {
  const live = useLiveContent();
  const groups = live.status === "ready" ? sidebarGroups(s, localizePosts(live.news, lang), localizeCareLinks(live, lang), lang) : initial;
  return <PostSidebar title={s.title} groups={groups} {...props} />;
}
