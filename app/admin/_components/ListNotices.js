import { fill } from "../_lib/dictionary";
import Icon from "./Icon";
import Notice from "./Notice";

/* The notices after a save, a delete or the mockup clean-up (?saved= …).
   savedText: the save message, if not the one for a new post. */
export default function ListNotices({ params, items, route, path, t, hrefFor, savedText = t.notice.saved }) {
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
          {fill(savedText, { title: savedItem.de.title })}
        </Notice>
      )}
      {deleted && <Notice {...common}>{fill(t.notice.deleted, { title: deleted })}</Notice>}
      {deletedMocks && <Notice {...common}>{fill(t.notice.deletedMocks, { n: Number(deletedMocks) || 0 })}</Notice>}
    </>
  );
}
