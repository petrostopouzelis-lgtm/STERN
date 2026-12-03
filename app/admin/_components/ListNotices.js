import { fill } from "../_lib/dictionary";
import Icon from "./Icon";
import Notice from "./Notice";

/* The notices after a save, a delete or the mockup clean-up (?saved= …). */
export default function ListNotices({ params, items, route, path, t, hrefFor }) {
  const { saved, deleted, deletedMocks } = params;
  const savedItem = saved ? items.find((item) => item.slug === saved) : null;
  const common = { dismissHref: path, dismissLabel: t.notice.dismiss };
  return (
    <>
      {savedItem && (
        <Notice
          {...common}
          action={
            <a href={hrefFor(route, "de", savedItem.slug)} target="_blank" rel="noreferrer" className="ad-notice-link">
              {t.notice.view}
              <Icon name="external" size={14} />
            </a>
          }
        >
          {fill(t.notice.saved, { title: savedItem.de.title })}
        </Notice>
      )}
      {deleted && <Notice {...common}>{fill(t.notice.deleted, { title: deleted })}</Notice>}
      {deletedMocks && <Notice {...common}>{fill(t.notice.deletedMocks, { n: Number(deletedMocks) || 0 })}</Notice>}
    </>
  );
}
