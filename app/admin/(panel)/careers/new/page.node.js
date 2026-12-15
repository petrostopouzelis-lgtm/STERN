import { io } from "next/cache";
import { SITE_URL } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getAdminText } from "../../../_lib/lang";
import EntryForm from "../../../_components/EntryForm";
import PageHead from "../../../_components/PageHead";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.form.jobsTitle };
}

export default async function NewEntryPage() {
  const { t } = await getAdminText();
  await io(); // today's date as the default, per request
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <PageHead title={t.form.jobsTitle} sub={t.form.jobsSub} back={{ href: "/admin/careers", label: t.list.jobsTitle }} />
      <EntryForm kind="jobs" today={today} t={t} siteUrl={SITE_URL} siteName={brands[defaultBrandId].companyName} />
    </>
  );
}
