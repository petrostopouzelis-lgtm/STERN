import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { SITE_URL } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getItem } from "@/lib/store";
import { getAdminText } from "../../../_lib/lang";
import EntryForm from "../../../_components/EntryForm";
import PageHead from "../../../_components/PageHead";

export const instant = false;

export async function generateMetadata({ params }) {
  await requireAdmin();
  const [{ t }, { slug }] = await Promise.all([getAdminText(), params]);
  const entry = await getItem("internships", slug);
  return { title: entry ? `${entry.de.title} · ${t.list.internshipsTitle}` : t.list.internshipsTitle };
}

/* /admin/internships/<slug>: edit an existing internship (read fresh from the store, not cached). */
export default async function EditPage({ params }) {
  await requireAdmin(); // here too: the layout's redirect doesn't keep the page's data from being sent
  const [{ t }, { slug }] = await Promise.all([getAdminText(), params]);
  const entry = await getItem("internships", slug);
  if (!entry) notFound();
  const sub = [t.form.editSub, entry.hidden && t.form.editSubHidden, entry.mock && t.form.editSubMock].filter(Boolean).join(" ");
  return (
    <>
      <PageHead title={entry.de.title} sub={sub} back={{ href: "/admin/internships", label: t.list.internshipsTitle }} />
      <EntryForm kind="internships" entry={entry} t={t} siteUrl={SITE_URL} siteName={brands[defaultBrandId].companyName} />
    </>
  );
}
