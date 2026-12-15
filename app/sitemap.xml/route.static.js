import { brands } from "@/config/brands";
import { sitemapPages, sitemapXml } from "@/lib/sitemap";

/* /sitemap.xml in the static build: this company's pages. hosting/api/sitemap.php
   adds the news posts, jobs and care services from the database. */
export const dynamic = "force-static";

export const GET = async () => new Response(sitemapXml(sitemapPages(brands[process.env.NEXT_PUBLIC_BRAND])));
