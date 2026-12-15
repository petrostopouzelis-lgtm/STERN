import { href } from "@/lib/routes";
import { rightsPosts } from "@/content/rights";
import { getAdminText } from "../../_lib/lang";
import Icon from "../../_components/Icon";
import PageHead from "../../_components/PageHead";

export const instant = false;

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.pages.title };
}

/* the custom-built pages (route key in lib/routes.js -> content in content/rights.js) */
const PAGES = ["careReceiverRights", "careTakerRights"];

/* /admin/pages. Pages with their own layout (the care rights pages, with their
   accordions) are listed here so the admin can find them, but they are not
   editable: text and layout live in the code. */
export default async function CustomPagesPage() {
  const { t } = await getAdminText();
  const tl = t.list;
  const tp = t.pages;

  return (
    <>
      <PageHead title={tp.title} sub={tp.sub} />
      <div className="ad-notice ad-notice--info" role="note">
        <Icon name="lock" size={18} />
        <p>{tp.notice}</p>
      </div>

      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead>
            <tr>
              <th scope="col">{tp.col}</th>
              <th scope="col">{tp.colAddress}</th>
              <th scope="col">{tl.colStatus}</th>
              <th scope="col">
                <span className="ad-sr">{tl.view}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {PAGES.map((key) => {
              const page = rightsPosts[key];
              return (
                <tr key={key}>
                  <td className="ad-cell-first">
                    <div className="ad-cell-main">
                      {/* eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail */}
                      <img src={page.image} alt="" className="ad-thumb" loading="lazy" />
                      <span className="ad-cell-text">
                        <span className="ad-cell-title">{page.de.title}</span>
                        <span className="ad-cell-sub" lang="en">
                          {page.en.title}
                        </span>
                      </span>
                    </div>
                  </td>
                  <td className="ad-cell-quiet">{href(key, "de")}</td>
                  <td>
                    <span className="ad-pill ad-pill--quiet" title={tp.statusHint}>
                      <Icon name="lock" size={14} />
                      {tp.status}
                    </span>
                  </td>
                  <td className="ad-cell-actions">
                    <a href={href(key, "de")} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewDe})`}>
                      <span className="ad-lang-tag">DE</span>
                      <span className="ad-sr">
                        {tl.view} ({tl.viewDe})
                      </span>
                    </a>
                    <a href={href(key, "en")} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewEn})`}>
                      <span className="ad-lang-tag">EN</span>
                      <span className="ad-sr">
                        {tl.view} ({tl.viewEn})
                      </span>
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
