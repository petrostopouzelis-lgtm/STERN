import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { href } from "@/lib/routes";
import { getCollection } from "@/lib/store";
import { fill } from "../../_lib/dictionary";
import { getAdminText } from "../../_lib/lang";
import { toRows } from "../../_lib/rows";
import Icon from "../../_components/Icon";
import ItemTable from "../../_components/ItemTable";
import ListNotices from "../../_components/ListNotices";
import PageHead from "../../_components/PageHead";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.list.internshipsTitle };
}

export default async function ListPage({ searchParams }) {
  await requireAdmin(); // here too: the layout's redirect doesn't keep the page's data from being sent
  const [{ lang, t }, params, items] = await Promise.all([getAdminText(), searchParams, getCollection("internships")]);
  return (
    <>
      <PageHead
        title={t.list.internshipsTitle}
        sub={fill(t.list.internshipsSub, { n: items.filter((item) => !item.hidden).length })}
        actions={
          <Link href="/admin/internships/new" className="ad-button">
            <Icon name="plus" size={16} />
            {t.list.newInternship}
          </Link>
        }
      />
      <ListNotices params={params} items={items} route="careers" path="/admin/internships" t={t} hrefFor={href} />
      <ItemTable rows={toRows(items, "careers", lang, "/admin/internships")} collection="internships" back="/admin/internships" t={t} full empty={t.list.emptyInternships} />
    </>
  );
}
