import Link from "next/link";
import { requireAdmin, usingDefaultLogin } from "@/lib/admin-auth";
import { href } from "@/lib/routes";
import { getCollection } from "@/lib/store";
import { getCareEntries, servicePagesOpen } from "@/content/care-posts";
import { fill } from "../_lib/dictionary";
import { getAdminText } from "../_lib/lang";
import { toRows } from "../_lib/rows";
import Icon from "../_components/Icon";
import ItemTable from "../_components/ItemTable";
import LaunchCheck from "../_components/LaunchCheck";
import ListNotices from "../_components/ListNotices";
import PageHead from "../_components/PageHead";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.overview.title };
}

const OVERVIEW_ROWS = 5;

/* /admin. Question: is the site ready to launch, and what is on it?
   Main column: the newest news posts and the jobs; rail: the launch check
   (which also counts the care service posts still showing the design text). */
export default async function AdminOverview({ searchParams }) {
  await requireAdmin(); // here too: the layout's redirect doesn't keep the page's data from being sent
  const [{ lang, t }, params, news, jobs, internships, care, pagesOn] = await Promise.all([
    getAdminText(),
    searchParams,
    getCollection("news"),
    getCollection("jobs"),
    getCollection("internships"),
    getCareEntries(),
    servicePagesOpen(),
  ]);
  const live = (items) => items.filter((item) => !item.hidden).length;
  const mocks = [...news, ...jobs, ...internships].filter((item) => item.mock);
  const sub =
    mocks.length > 1
      ? fill(t.overview.findingMocks, { n: mocks.length })
      : mocks.length === 1
        ? t.overview.findingMock
        : fill(t.overview.findingReady, { news: live(news), jobs: live(jobs), internships: live(internships) });

  return (
    <>
      <PageHead
        title={t.overview.title}
        sub={sub}
        actions={
          <>
            <Link href="/admin/careers/new" className="ad-button ad-button--secondary">
              <Icon name="plus" size={16} />
              {t.list.newJob}
            </Link>
            <Link href="/admin/news/new" className="ad-button">
              <Icon name="plus" size={16} />
              {t.list.newPost}
            </Link>
          </>
        }
      />
      <ListNotices params={params} items={[]} route="news" path="/admin" t={t} hrefFor={href} />

      <div className="ad-overview">
        <div className="ad-stack">
          <section className="ad-panel" aria-labelledby="ov-news">
            <div className="ad-panel-head">
              <h2 id="ov-news" className="ad-panel-title">
                {t.nav.news} <span className="ad-panel-count">{news.length}</span>
              </h2>
              <Link href="/admin/news" className="ad-link">
                {t.overview.viewAll}
              </Link>
            </div>
            <ItemTable rows={toRows(news.slice(0, OVERVIEW_ROWS), "news", lang)} collection="news" back="/admin" t={t} empty={t.list.emptyNews} />
          </section>

          <section className="ad-panel" aria-labelledby="ov-jobs">
            <div className="ad-panel-head">
              <h2 id="ov-jobs" className="ad-panel-title">
                {t.nav.jobs} <span className="ad-panel-count">{jobs.length}</span>
              </h2>
              <Link href="/admin/careers" className="ad-link">
                {t.overview.viewAll}
              </Link>
            </div>
            <ItemTable rows={toRows(jobs.slice(0, OVERVIEW_ROWS), "careers", lang)} collection="jobs" back="/admin" t={t} empty={t.list.emptyJobs} />
          </section>

          <section className="ad-panel" aria-labelledby="ov-internships">
            <div className="ad-panel-head">
              <h2 id="ov-internships" className="ad-panel-title">
                {t.nav.internships} <span className="ad-panel-count">{internships.length}</span>
              </h2>
              <Link href="/admin/internships" className="ad-link">
                {t.overview.viewAll}
              </Link>
            </div>
            <ItemTable
              rows={toRows(internships.slice(0, OVERVIEW_ROWS), "careers", lang, "/admin/internships")}
              collection="internships"
              back="/admin"
              t={t}
              empty={t.list.emptyInternships}
            />
          </section>
        </div>

        <LaunchCheck
          t={t}
          mocks={mocks.map((item) => item.de.title)}
          defaultLogin={usingDefaultLogin}
          siteUrl={process.env.NEXT_PUBLIC_SITE_URL || ""}
          ownPosts={news.filter((item) => !item.mock).length}
          care={pagesOn ? { open: care.filter((item) => item.mock).length, total: care.length } : null}
        />
      </div>
    </>
  );
}
