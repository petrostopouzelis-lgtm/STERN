import { fill } from "../_lib/dictionary";
import Icon from "./Icon";
import Notice from "./Notice";

/* The notices after an action, from the address the action redirected to:
   ?saved= (new post, slug), ?updated= (edited, slug), ?hid= / ?shown= (title),
   ?deleted= (title), ?deletedMocks= (count). */
export default function ListNotices({ params, items, route, path, t, hrefFor }) {
  const { saved, updated, hid, shown, deleted, deletedMocks } = params;
  const slug = saved || updated;
  const item = slug ? items.find((entry) => entry.slug === slug) : null;
  const common = { dismissHref: path, dismissLabel: t.notice.dismiss };
  return (
    <>
      {item && (
        <Notice
          {...common}
          action={
            item.hidden ? null : (
              <a href={hrefFor(route, "de", item.slug)} target="_blank" rel="noreferrer" className="ad-notice-link">
                {t.notice.view}
                <Icon name="external" size={14} />
              </a>
            )
          }
        >
          {fill(saved ? t.notice.saved : t.notice.updated, { title: item.de.title })}
        </Notice>
      )}
      {hid && <Notice {...common}>{fill(t.notice.hid, { title: hid })}</Notice>}
      {shown && <Notice {...common}>{fill(t.notice.shown, { title: shown })}</Notice>}
      {deleted && <Notice {...common}>{fill(t.notice.deleted, { title: deleted })}</Notice>}
      {deletedMocks && <Notice {...common}>{fill(t.notice.deletedMocks, { n: Number(deletedMocks) || 0 })}</Notice>}
    </>
  );
}
