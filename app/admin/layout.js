import { Suspense } from "react";
import { DM_Sans, DM_Serif_Text } from "next/font/google";
import "@/styles/tokens.css";
import "./admin.css";

/* /admin has its own root layout: no site header or footer, the brand's fonts
   and colour tokens (the post preview uses the site's own card styles), and
   it stays out of search engines. */

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-dm-sans", display: "swap" });
const dmSerifText = DM_Serif_Text({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-dm-serif-text", display: "swap" });

// behind a login: every admin page renders on the server per request
export const instant = false;

export const metadata = {
  title: { default: "Admin | STERN", template: "%s | Admin | STERN" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="de" className={`${dmSans.variable} ${dmSerifText.variable}`}>
      <body className="admin">
        {/* the pages read the login cookie, so they render behind this boundary */}
        <Suspense fallback={<div className="ad-loading" aria-busy="true" />}>{children}</Suspense>
      </body>
    </html>
  );
}
