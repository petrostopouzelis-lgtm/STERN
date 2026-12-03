import Link from "next/link";
import Icon from "./Icon";

/* Confirmation after saving or deleting (from the URL), with a close link. */
export default function Notice({ children, tone = "ok", dismissHref, dismissLabel, action }) {
  return (
    <div className={`ad-notice ad-notice--${tone}`} role="status">
      <Icon name={tone === "ok" ? "check" : "alert"} size={18} />
      <p>{children}</p>
      {action}
      {dismissHref && (
        <Link href={dismissHref} className="ad-iconbutton ad-notice-close" scroll={false}>
          <Icon name="close" size={16} />
          <span className="ad-sr">{dismissLabel}</span>
        </Link>
      )}
    </div>
  );
}
