import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getAdminText } from "../_lib/lang";
import Icon from "../_components/Icon";
import LangSwitch from "../_components/LangSwitch";
import LoginForm from "../_components/LoginForm";

export const instant = false; // behind the login, rendered per request

export async function generateMetadata() {
  const { t } = await getAdminText();
  return { title: t.login.title };
}

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  const { lang, t } = await getAdminText();
  return (
    <main className="ad-login" lang={lang}>
      <div className="ad-login-card">
        <Image src="/brand/frankfurt-full-primary.png" alt="Ambulante Alten- und Krankenpflege Stern GmbH" width={220} height={75} priority className="ad-login-logo" />
        <div>
          <h1 className="ad-title">{t.login.title}</h1>
          <p className="ad-sub">{t.login.sub}</p>
        </div>
        <LoginForm t={t} />
      </div>
      <div className="ad-login-foot">
        <Link href="/" className="ad-link">
          <Icon name="back" size={16} />
          {t.login.back}
        </Link>
        <LangSwitch lang={lang} label={t.nav.language} />
      </div>
    </main>
  );
}
