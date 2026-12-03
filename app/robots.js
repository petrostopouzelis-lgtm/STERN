import { SITE_URL } from "@/lib/seo";

/* /robots.txt: everything may be crawled except the internal design-system page. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design-system", "/en/design-system"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
