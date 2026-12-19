"use client";

import { useLiveContent } from "@/lib/live-content";
import { localizeCareLinks, localizeOpenings, localizePosts } from "@/lib/localize";
import { siteMapGroups } from "@/lib/site-map";
import SiteMap from "./SiteMap";

/**
 * SiteMap with the posts, jobs and services from /api/content.php (static
 * build). Until they arrive, and without JavaScript, it lists the pages and the
 * services known while building (care).
 */
export default function LiveSiteMap({ care, lang, ...pages }) {
  const live = useLiveContent();
  const content =
    live.status === "ready"
      ? { news: localizePosts(live.news, lang), jobs: localizeOpenings(live, lang), care: localizeCareLinks(live, lang) }
      : { news: [], jobs: [], care };
  return <SiteMap groups={siteMapGroups({ ...pages, ...content, lang })} />;
}
