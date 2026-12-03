import { requireAdmin } from "@/lib/admin-auth";
import { getAdminText } from "../_lib/lang";
import MobileNav from "../_components/MobileNav";
import Sidebar from "../_components/Sidebar";

/* The logged-in admin: a tinted frame (sidebar) around a white sheet.
   Grid at 1440: 232 sidebar + 1200 sheet + 8 inset; sheet padding 24 → 1152 content. */

export const instant = false;

export default async function PanelLayout({ children }) {
  await requireAdmin();
  const { lang, t } = await getAdminText();
  return (
    <div className="ad-shell" lang={lang}>
      <MobileNav title={`STERN · ${t.product}`} labels={t.nav} />
      <Sidebar lang={lang} t={t} />
      <main className="ad-sheet">{children}</main>
    </div>
  );
}
