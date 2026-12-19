import { sitemapEntry, sitemapPages, sitemapXml } from "@/lib/sitemap";
import { getPostSlugs } from "@/content/news";
import { getJobSlugs } from "@/content/careers";
import { CARE_POSTS, servicePagesOpen } from "@/content/care-posts";

/* /sitemap.xml: the pages (lib/sitemap.js), news posts, jobs and care services.
   A route and not sitemap.js: only routes can differ between the two builds. */
export async function GET() {
  const [posts, jobs, servicePages] = await Promise.all([getPostSlugs(), getJobSlugs(), servicePagesOpen()]);
  const xml = sitemapXml([
    ...sitemapPages(),
    ...posts.flatMap((post) => sitemapEntry("news", post.slug, { lastModified: post.date, priority: 0.6 })),
    ...jobs.flatMap((job) => sitemapEntry("careers", job.slug, { lastModified: job.date, priority: 0.6 })),
    ...(servicePages ? CARE_POSTS : []).flatMap((post) => sitemapEntry("services", post.slug, { priority: 0.7 })),
  ]);
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
