import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { SITE_URL } from "@/lib/seo";
import { brands, defaultBrandId } from "@/config/brands";
import { getCareEntries, servicePagesOpen } from "@/content/care-posts";
import { fill } from "../../../_lib/dictionary";
import { getAdminText } from "../../../_lib/lang";
import CareForm from "../../../_components/CareForm";
import PageHead from "../../../_components/PageHead";

export const instant = false;

export async function generateMetadata({ params }) {
  await requireAdmin();
  const [{ t }, { slug }, entries] = await Promise.all([getAdminText(), params, getCareEntries()]);
  const entry = entries.find((item) => item.slug === slug);
  return { title: entry ? `${entry.de.title} · ${t.care.title}` : t.care.title };
}

/* /admin/care/<slug>: edit one of the care service posts. */
export default async function CareEditPage({ params }) {
  await requireAdmin(); // here too: the layout's redirect doesn't keep the page's data from being sent
  const [{ t }, { slug }, entries, pagesOn] = await Promise.all([getAdminText(), params, getCareEntries(), servicePagesOpen()]);
  const entry = entries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return (
    <>
      <PageHead title={entry.de.title} sub={fill(t.care.editSub, { title: entry.de.title })} back={{ href: "/admin/care", label: t.care.back }} />
      <CareForm entry={entry} pagesOn={pagesOn} t={t} siteUrl={SITE_URL} siteName={brands[defaultBrandId].companyName} />
    </>
  );
}
