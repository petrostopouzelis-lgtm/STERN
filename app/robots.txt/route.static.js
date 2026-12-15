import { brands } from "@/config/brands";
import { robotsTxt } from "@/lib/sitemap";

/* /robots.txt in the static build, with this company's sitemap address. */
export const dynamic = "force-static";

export const GET = async () => new Response(robotsTxt(brands[process.env.NEXT_PUBLIC_BRAND]));
