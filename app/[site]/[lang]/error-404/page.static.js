import NotFoundContent from "../NotFoundContent";

/* The 404 page in the static build: scripts/build-static.mjs saves it as
   404.html per language and hosting/api/page.php sends it with the status 404.
   The Node build shows ../not-found.js instead. */
export const metadata = { title: "404", robots: { index: false } };

export default function Error404() {
  return <NotFoundContent />;
}
