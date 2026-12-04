import { href } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";
import { getPostSlugs } from "@/content/news";
import { getJobSlugs } from "@/content/careers";
import { CARE_POSTS } from "@/content/care-posts";

/*
 * /sitemap.xml: every public page in German and English, each with its other
 * language version. Pages without a design yet (team, legal pages) are left out:
 * add their route key to PAGES when they are built.
 */

const PAGES = [
  "home",
  "about",
  "mission",
  "services",
  "careForMyself",
  "careForLovedOne",
  "careReceiverRights",
  "careTakerRights",
  "locations",
  "news",
  "contact",
  "careers",
];

function entry(route, rest, extra = {}) {
  const languages = { de: absoluteUrl(href(route, "de", rest)), en: absoluteUrl(href(route, "en", rest)) };
  return ["de", "en"].map((lang) => ({
    url: languages[lang],
    alternates: { languages },
    ...extra,
  }));
}

export default async function sitemap() {
  const [posts, jobs] = await Promise.all([getPostSlugs(), getJobSlugs()]);
  return [
    ...PAGES.flatMap((route) => entry(route, "", { priority: route === "home" ? 1 : 0.8 })),
    ...posts.flatMap((post) => entry("news", post.slug, { lastModified: post.date, priority: 0.6 })),
    ...jobs.flatMap((job) => entry("careers", job.slug, { lastModified: job.date, priority: 0.6 })),
    ...CARE_POSTS.flatMap((post) => entry("services", post.slug, { priority: 0.7 })),
  ];
}
