import NotFoundContent from "./NotFoundContent";

/* The 404 page: a missing post (notFound() in a post page) and any address
   that matches no page ([...missing]/page.js). Figma has no design for it; it
   is built from the site's own parts (see NotFoundContent.js). The framework
   adds "noindex". */
export const metadata = { title: "404" };

export default function NotFound() {
  return <NotFoundContent />;
}
