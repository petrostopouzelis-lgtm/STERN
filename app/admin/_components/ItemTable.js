"use client";

import { useMemo, useState } from "react";
import { deleteItem } from "../actions";
import { fill } from "../_lib/dictionary";
import ConfirmDialog from "./ConfirmDialog";
import Icon from "./Icon";

/**
 * News posts or jobs as a table: thumbnail, German title with the English one
 * under it, author, date, status, and the two actions. Figma mockups carry the
 * amber "delete before launch" mark.
 *   rows: [{ slug, image, title, titleEn, author, date, dateIso, mock, hrefDe, hrefEn }]
 *   full: tabs (all / own / mockups) and a search; otherwise a compact list
 */
export default function ItemTable({ rows, collection, back, t, full = false, empty }) {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const tl = t.list;

  const counts = { all: rows.length, live: rows.filter((r) => !r.mock).length, mock: rows.filter((r) => r.mock).length };
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (tab === "all" || (tab === "mock" ? r.mock : !r.mock)) &&
        (!q || [r.title, r.titleEn, r.slug, r.author].some((value) => value?.toLowerCase().includes(q)))
    );
  }, [rows, tab, query]);

  if (!rows.length) return <p className="ad-empty">{empty}</p>;

  return (
    <div className="ad-table-wrap">
      {full && (
        <>
          <div className="ad-tabs" role="tablist" aria-label={tl.colStatus}>
            {[
              ["all", tl.tabAll],
              ["live", tl.tabLive],
              ["mock", tl.tabMock],
            ].map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} className="ad-tab" onClick={() => setTab(id)}>
                {label}
                <span className="ad-tab-count">{counts[id]}</span>
              </button>
            ))}
          </div>
          <div className="ad-toolbar">
            <label className="ad-search">
              <Icon name="search" size={16} />
              <span className="ad-sr">{tl.search}</span>
              <input type="search" value={query} placeholder={tl.searchPlaceholder} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <span className="ad-muted ad-num">{fill(tl.count, { n: visible.length, total: rows.length })}</span>
          </div>
        </>
      )}

      <table className={`ad-table ${full ? "" : "ad-table--compact"}`}>
        <thead>
          <tr>
            <th scope="col">{collection === "news" ? tl.colPost : tl.colJob}</th>
            {full && <th scope="col">{tl.colAuthor}</th>}
            <th scope="col" className="ad-num">
              {tl.colDate}
            </th>
            <th scope="col">{tl.colStatus}</th>
            <th scope="col">
              <span className="ad-sr">{tl.view}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={row.slug} className={row.mock ? "is-mock" : undefined}>
              <td className="ad-cell-first">
                <div className="ad-cell-main">
                {/* eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail */}
                <img src={row.image} alt="" className="ad-thumb" loading="lazy" />
                <span className="ad-cell-text">
                  <a href={row.hrefDe} target="_blank" rel="noreferrer" className="ad-cell-title">
                    {row.title}
                  </a>
                  <span className="ad-cell-sub" lang="en">
                    {row.titleEn}
                  </span>
                  <span className="ad-cell-sub ad-cell-phone">
                    {row.date}
                    {row.author ? ` · ${row.author}` : ""}
                  </span>
                </span>
                </div>
              </td>
              {full && <td className="ad-cell-quiet">{row.author || <span aria-label="—">–</span>}</td>}
              <td className="ad-num ad-cell-quiet">
                <time dateTime={row.dateIso}>{row.date}</time>
              </td>
              <td>
                {row.mock ? (
                  <span className="ad-pill ad-pill--warn" title={tl.statusMock}>
                    <Icon name="alert" size={14} />
                    {full ? tl.statusMock : tl.statusMockShort}
                  </span>
                ) : (
                  <span className="ad-status">
                    <span className="ad-dot" aria-hidden="true" />
                    {tl.statusLive}
                  </span>
                )}
              </td>
              <td className="ad-cell-actions">
                <a href={row.hrefDe} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewDe})`}>
                  <span className="ad-lang-tag">DE</span>
                  <span className="ad-sr">
                    {tl.view} ({tl.viewDe})
                  </span>
                </a>
                <a href={row.hrefEn} target="_blank" rel="noreferrer" className="ad-iconbutton" title={`${tl.view} (${tl.viewEn})`}>
                  <span className="ad-lang-tag">EN</span>
                  <span className="ad-sr">
                    {tl.view} ({tl.viewEn})
                  </span>
                </a>
                <ConfirmDialog
                  trigger={{ label: `${tl.delete}: ${row.title}`, icon: "trash", className: "ad-iconbutton ad-iconbutton--danger", iconOnly: true }}
                  title={t.dialog.deleteTitle}
                  text={fill(t.dialog.deleteText, { title: row.title })}
                  confirmLabel={t.dialog.confirm}
                  workingLabel={t.dialog.working}
                  cancelLabel={t.dialog.cancel}
                  action={deleteItem}
                  fields={{ collection, slug: row.slug, title: row.title, back }}
                />
              </td>
            </tr>
          ))}
          {!visible.length && (
            <tr>
              <td colSpan={full ? 5 : 4} className="ad-empty-row">
                {query.trim() ? fill(tl.emptyFilter, { q: query.trim() }) : tl.emptyTab}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
