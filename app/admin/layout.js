import { Suspense } from "react";
import "./admin.css";

/* /admin has its own plain layout (no site header or footer) and stays out of search engines. */

// behind a login: every admin page renders on the server per request
export const instant = false;

export const metadata = {
  title: { default: "Admin | STERN", template: "%s | Admin | STERN" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="de">
      <body className="admin">
        {/* the pages read the login cookie, so they render behind this boundary */}
        <Suspense fallback={<p className="admin-loading">Laden … / Loading …</p>}>{children}</Suspense>
      </body>
    </html>
  );
}
