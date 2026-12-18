import Image from "next/image";
import Link from "next/link";
import { usingDefaultLogin } from "@/lib/admin-auth";
import { logout } from "../actions";
import Icon from "./Icon";
import LangSwitch from "./LangSwitch";
import NavLinks from "./NavLinks";

/* The tinted frame's left side: product mark and scope, the five areas, the
   website, and at the foot the language, the account and log out. */
export default function Sidebar({ lang, t }) {
  return (
    <aside id="ad-sidebar" className="ad-sidebar">
      <Link href="/admin" className="ad-brand">
        <Image src="/brand/frankfurt-monogram-primary.png" alt="" width={36} height={32} priority />
        <span className="ad-brand-text">
          <span className="ad-brand-name">STERN</span>
          <span className="ad-brand-scope">{t.product}</span>
        </span>
      </Link>

      <nav aria-label={t.nav.label} className="ad-nav">
        <NavLinks
          items={[
            { href: "/admin", label: t.nav.overview, icon: "overview", exact: true },
            { href: "/admin/news", label: t.nav.news, icon: "news" },
            { href: "/admin/careers", label: t.nav.jobs, icon: "jobs" },
            { href: "/admin/internships", label: t.nav.internships, icon: "internships" },
            { href: "/admin/care", label: t.nav.care, icon: "care" },
            { href: "/admin/pages", label: t.nav.pages, icon: "lock" },
          ]}
        />
        <a href="/" target="_blank" rel="noreferrer" className="ad-nav-link ad-nav-link--quiet">
          <Icon name="globe" size={18} />
          {t.nav.website}
          <Icon name="external" size={14} className="ad-nav-trail" />
        </a>
      </nav>

      <div className="ad-sidebar-foot">
        {usingDefaultLogin && (
          <p className="ad-pill ad-pill--warn ad-sidebar-warn">
            <Icon name="alert" size={14} />
            {t.nav.defaultLogin}
          </p>
        )}
        <div className="ad-sidebar-row">
          <span className="ad-muted">{t.nav.language}</span>
          <LangSwitch lang={lang} label={t.nav.language} />
        </div>
        <div className="ad-sidebar-row">
          <span className="ad-account">
            <span className="ad-avatar" aria-hidden="true">
              A
            </span>
            {t.nav.account}
          </span>
          <form action={logout}>
            <button type="submit" className="ad-iconbutton" title={t.nav.logout}>
              <Icon name="logout" size={18} />
              <span className="ad-sr">{t.nav.logout}</span>
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
