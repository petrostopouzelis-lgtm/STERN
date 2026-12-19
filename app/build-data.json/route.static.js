import { brands } from "@/config/brands";
import { legal } from "@/config/legal";
import { routes } from "@/lib/routes";
import { siteUrlFor } from "@/lib/seo";
import { jobBodyText } from "@/lib/rich-text";
import { seedCarePosts } from "@/content/care-posts";
import { seedPosts } from "@/content/news";
import { seedInternships, seedJobs } from "@/content/job-listings";

/* Site data for scripts/build-static.mjs, which turns it into .htaccess and the
   PHP side's files. Static build only; the script does not copy it to the host. */
export const dynamic = "force-static";

export const GET = async () => {
  const brand = brands[process.env.NEXT_PUBLIC_BRAND];
  const body = (item) => ({ ...item, body: jobBodyText(item.body) });
  const openings = (items) => items.map((job) => ({ ...job, de: body(job.de), en: body(job.en) }));
  return Response.json({
    brand: { id: brand.id, name: brand.companyName, town: brand.town, siteUrl: siteUrlFor(brand), urlIsSet: Boolean(brand.siteUrl), logo: brand.logos.full.src, monogram: brand.logos.monogram.src },
    legalReviewed: legal[brand.id].reviewed,
    routes,
    seed: { news: seedPosts, jobs: openings(seedJobs), internships: openings(seedInternships), care: seedCarePosts },
  });
};
