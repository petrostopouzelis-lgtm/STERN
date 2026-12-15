import { brands } from "@/config/brands";
import { legal } from "@/config/legal";
import { routes } from "@/lib/routes";
import { siteUrlFor } from "@/lib/seo";
import { jobBodyText } from "@/lib/rich-text";
import { CARE_POSTS, seedCarePosts } from "@/content/care-posts";
import { seedPosts } from "@/content/news";
import { seedJobs } from "@/content/careers";

/* Site data for scripts/build-static.mjs, which turns it into .htaccess and the
   PHP side's files. Static build only; the script does not copy it to the host. */
export const dynamic = "force-static";

export const GET = async () => {
  const brand = brands[process.env.NEXT_PUBLIC_BRAND];
  const body = (item) => ({ ...item, body: jobBodyText(item.body) });
  return Response.json({
    brand: { id: brand.id, name: brand.companyName, town: brand.town, siteUrl: siteUrlFor(brand), urlIsSet: Boolean(brand.siteUrl), logo: brand.logos.full.src, monogram: brand.logos.monogram.src },
    legalReviewed: legal[brand.id].reviewed,
    routes,
    careSlugs: CARE_POSTS.map((post) => post.slug),
    seed: { news: seedPosts, jobs: seedJobs.map((job) => ({ ...job, de: body(job.de), en: body(job.en) })), care: seedCarePosts },
  });
};
