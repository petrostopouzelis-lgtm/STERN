import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getItem } from "@/lib/store";
import { getAdminText } from "../../../_lib/lang";
import EntryForm from "../../../_components/EntryForm";
import PageHead from "../../../_components/PageHead";

export const instant = false;

export async function generateMetadata({ params }) {
  const [{ t }, { slug }] = await Promise.all([getAdminText(), params]);
  const entry = await getItem("jobs", slug);
  return { title: entry ? `${entry.de.title} · ${t.list.jobsTitle}` : t.list.jobsTitle };
}

/* /admin/careers/<slug>: edit an existing job (read fresh from the store, not cached). */
export default async function EditPage({ params }) {
  const [{ t }, { slug }] = await Promise.all([getAdminText(), params]);
  const entry = await getItem("jobs", slug);
  if (!entry) notFound();
  const sub = [t.form.editSub, entry.hidden && t.form.editSubHidden, entry.mock && t.form.editSubMock].filter(Boolean).join(" ");
  return (
    <>
      <PageHead title={entry.de.title} sub={sub} back={{ href: "/admin/careers", label: t.list.jobsTitle }} />
      <EntryForm kind="jobs" entry={entry} t={t} siteUrl={SITE_URL} siteName={brands[defaultBrandId].companyName} />
    </>
  );
}
