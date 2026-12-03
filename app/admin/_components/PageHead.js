import Link from "next/link";
import Icon from "./Icon";

/* Title row: optional back link, the h1 and one grey line, actions on the right. */
export default function PageHead({ title, sub, back, actions }) {
  return (
    <header className="ad-head">
      <div className="ad-head-text">
        {back && (
          <Link href={back.href} className="ad-back">
            <Icon name="back" size={16} />
            {back.label}
          </Link>
        )}
        <h1 className="ad-title">{title}</h1>
        {sub && <p className="ad-sub">{sub}</p>}
      </div>
      {actions && <div className="ad-head-actions">{actions}</div>}
    </header>
  );
}
