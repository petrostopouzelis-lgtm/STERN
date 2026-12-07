import { notFound } from "next/navigation";

/* Any address in a language that matches no page (/gibts-nicht, /en/nope)
   shows the site's 404 page (../not-found.js) inside the normal header and
   footer, in the right language, instead of the framework's plain page. */

// it only ever shows the 404 page, so there is no instant navigation to check (as in the post pages)
export const instant = false;

export default function Missing() {
  notFound();
}
