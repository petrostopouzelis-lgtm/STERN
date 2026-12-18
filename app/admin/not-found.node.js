import Image from "next/image";
import Link from "next/link";
import { getAdminText } from "./_lib/lang";
import Icon from "./_components/Icon";

/* The admin's 404 page: unknown /admin addresses ([...missing]) and admin
   items that don't exist (notFound() in the edit pages). Same card as the
   login page, in the admin's language; logged in or not. */
export default async function AdminNotFound() {
  const { lang, t } = await getAdminText();
  return (
    <main className="ad-login" lang={lang}>
      <div className="ad-login-card">
        <Image src="/brand/frankfurt-full-primary.png" alt="Ambulante Alten- und Krankenpflege Stern GmbH" width={220} height={75} priority className="ad-login-logo" />
        <div>
          <h1 className="ad-title">{t.notFound.title}</h1>
          <p className="ad-sub">{t.notFound.sub}</p>
        </div>
        <Link href="/admin" className="ad-button ad-button--block">
          {t.notFound.overview}
        </Link>
      </div>
      <div className="ad-login-foot">
        <Link href="/" className="ad-link">
          <Icon name="back" size={16} />
          {t.login.back}
        </Link>
      </div>
    </main>
  );
}
