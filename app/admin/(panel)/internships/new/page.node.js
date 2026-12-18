import { io } from "next/cache";
import { SITE_URL } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getAdminText } from "../../../_lib/lang";
import EntryForm from "../../../_components/EntryForm";
import PageHead from "../../../_components/PageHead";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.form.internshipsTitle };
}

export default async function NewEntryPage() {
  const { t } = await getAdminText();
  await io(); // today's date as the default, per request
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHead title={t.form.internshipsTitle} sub={t.form.internshipsSub} back={{ href: "/admin/internships", label: t.list.internshipsTitle }} />
      <EntryForm kind="internships" today={today} t={t} siteUrl={SITE_URL} siteName={brands[defaultBrandId].companyName} />
    </>
  );
}
