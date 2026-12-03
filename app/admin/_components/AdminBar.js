import Link from "next/link";
import { usingDefaultLogin } from "@/lib/admin-auth";
import { logout } from "../actions";

/** Top bar of the logged-in admin pages, with the default-password warning. */
export default function AdminBar() {
  return (
    <>
      <header className="admin-bar">
        <strong>
          <Link href="/admin">STERN Admin</Link>
        </strong>
        <nav aria-label="Admin">
          <Link href="/admin">Übersicht / Overview</Link>
          <Link href="/" target="_blank">
            Website ↗
          </Link>
          <form action={logout}>
            <button type="submit" className="admin-button admin-button--ghost">
              Abmelden / Log out
            </button>
          </form>
        </nav>
      </header>
      {usingDefaultLogin && (
        <div className="admin-wrap" style={{ paddingBottom: 0 }}>
          <p className="admin-notice admin-notice--danger">
            <strong>Standard-Login aktiv (123 / 123).</strong> Vor dem Livegang ADMIN_USERNAME und ADMIN_PASSWORD setzen (siehe README). /{" "}
            <strong>Default login in use (123 / 123).</strong> Set ADMIN_USERNAME and ADMIN_PASSWORD before launch (see README).
          </p>
        </div>
      )}
    </>
  );
}
