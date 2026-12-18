import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { href } from "@/lib/routes";
import { getCareEntries, servicePagesOpen } from "@/content/care-posts";
import { fill } from "../../_lib/dictionary";
import { getAdminText } from "../../_lib/lang";
import Icon from "../../_components/Icon";
import ListNotices from "../../_components/ListNotices";
import Notice from "../../_components/Notice";
import PageHead from "../../_components/PageHead";
import ServicePagesSwitch from "../../_components/ServicePagesSwitch";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.care.title };
}

/* /admin/care. The care service posts, in the order of the cards on the
   Services page. Fixed set: each row can be edited and viewed, none added or
   deleted. "Placeholder" until a post has been saved here once. The switch on top
   turns the services' own pages on and off, all together. */
export default async function CareListPage({ searchParams }) {
  await requireAdmin(); // here too: the layout's redirect doesn't keep the page's data from being sent
  const [{ t }, params, entries, pagesOn] = await Promise.all([getAdminText(), searchParams, getCareEntries(), servicePagesOpen()]);
  const tl = t.list;
  const tc = t.care;

  return (
    <>
      <PageHead title={tc.title} sub={fill(tc.sub, { n: entries.length })} />
      {/* "View" after saving: the service's page, or the Services page with its card */}
      <ListNotices params={params} items={entries} route="services" path="/admin/care" t={t} hrefFor={pagesOn ? href : (route, lang) => href(route, lang)} />
      {params.pages && (
        <Notice dismissHref="/admin/care" dismissLabel={t.notice.dismiss}>
          {pagesOn ? tc.pages.noticeOn : tc.pages.noticeOff}
        </Notice>
      )}
      <ServicePagesSwitch on={pagesOn} t={t} />

      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead>
            <tr>
              <th scope="col">{tc.col}</th>
              <th scope="col">{tc.colAddress}</th>
              <th scope="col">{tl.colStatus}</th>
              <th scope="col">
                <span className="ad-sr">{tc.edit}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.slug}>
                <td className="ad-cell-first">
                  <div className="ad-cell-main">
                    {/* eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail */}
                    <img src={entry.image} alt="" className="ad-thumb" loading="lazy" />
                    <span className="ad-cell-text">
                      <Link href={`/admin/care/${entry.slug}`} className="ad-cell-title">
                        {entry.de.title}
                      </Link>
                      <span className="ad-cell-sub" lang="en">
                        {entry.en.title}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="ad-cell-quiet">/leistungen/{entry.slug}</td>
                <td>
                  {entry.mock ? (
                    <span className="ad-pill ad-pill--warn" title={tc.statusPlaceholderHint}>
                      <Icon name="alert" size={14} />
                      {tc.statusPlaceholder}
                    </span>
                  ) : (
                    <span className="ad-status">
                      <span className="ad-dot" aria-hidden="true" />
                      {tl.statusLive}
                    </span>
                  )}
                </td>
                <td className="ad-cell-actions">
                  {pagesOn && (
                    <>
                      <a href={href("services", "de", entry.slug)} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewDe})`}>
                        <span className="ad-lang-tag">DE</span>
                        <span className="ad-sr">
                          {tl.view} ({tl.viewDe})
                        </span>
                      </a>
                      <a href={href("services", "en", entry.slug)} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewEn})`}>
                        <span className="ad-lang-tag">EN</span>
                        <span className="ad-sr">
                          {tl.view} ({tl.viewEn})
                        </span>
                      </a>
                    </>
                  )}
                  <Link href={`/admin/care/${entry.slug}`} className="ad-button ad-button--secondary ad-button--small">
                    <Icon name="edit" size={16} />
                    {tc.edit}
                    <span className="ad-sr">: {entry.de.title}</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
