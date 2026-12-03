import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import AdminBar from "../../_components/AdminBar";
import JobForm from "../../_components/JobForm";

export const instant = false; // behind the login, rendered per request

export const metadata = { title: "Neue Stelle / New job" };

export default async function NewJobPage() {
  await requireAdmin();
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <AdminBar />
      <main className="admin-wrap">
        <p>
          <Link href="/admin">← Übersicht / Overview</Link>
        </p>
        <h1 style={{ margin: "16px 0 24px" }}>Neue Stelle / New job post</h1>
        <JobForm today={today} />
      </main>
    </>
  );
}
