import { notFound } from "next/navigation";

/* Any /admin address that has no page of its own (e.g. /admin/nope, or the
   removed /admin/pages): the admin's 404 page (../not-found.node.js). Without
   this, such addresses fell through to app/[site]/[lang] and crashed. */
export default function AdminMissing() {
  notFound();
}
