/**
 * Post pages in the static build. A post written in the PHP admin has no page
 * of its own in the build, so there is one page per kind and language with
 * these markers, and hosting/api/page.php fills them in for each address
 * (title, description, preview image, structured data, text without JavaScript).
 * The visible post is drawn from the same data in the browser (Live*Post.js).
 */

/** The template's own slug; scripts/build-static.mjs looks for the pages by it. */
export const TEMPLATE_SLUG = "__SLUG__";

export const template = {
  slug: TEMPLATE_SLUG,
  title: "__TITLE__",
  excerpt: "__EXCERPT__",
  description: "__DESCRIPTION__", // the excerpt, cut to a search result's length
  image: "/__IMAGE__",
  author: "__AUTHOR__",
  date: "__DATE__",
  bodyHtml: "__BODY_HTML__",
};

export const templateParams = () => [{ slug: TEMPLATE_SLUG }];
