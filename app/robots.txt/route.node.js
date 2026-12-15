import { robotsTxt } from "@/lib/sitemap";

/* /robots.txt (Frankfurt's sitemap address; TODO: one per domain, as in the static build). A route and
   not robots.js: only routes can differ between the two builds (next.config.mjs). */
export const GET = async () => new Response(robotsTxt(), { headers: { "Content-Type": "text/plain" } });
