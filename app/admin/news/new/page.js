import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import AdminBar from "../../_components/AdminBar";
import NewsForm from "../../_components/NewsForm";

export const instant = false; // behind the login, rendered per request

export const metadata = { title: "Neuer Beitrag / New post" };

export default async function NewNewsPage() {
  await requireAdmin();
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <AdminBar />
      <main className="admin-wrap">
        <p>
          <Link href="/admin">← Übersicht / Overview</Link>
        </p>
        <h1 style={{ margin: "16px 0 24px" }}>Neuer News-Beitrag / New news post</h1>
        <NewsForm today={today} />
      </main>
    </>
  );
}
