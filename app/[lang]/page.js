import Link from "next/link";
import { href } from "@/lib/routes";

/*
 * Home page: not built yet (next step after the design system).
 * Temporary developer placeholder, not client copy.
 */
export default async function HomePage({ params }) {
  const { lang } = await params;
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Work in progress</p>
        <h1 className="title-main">STERN</h1>
        <p className="content-main" style={{ marginTop: "var(--space-m)" }}>
          The pages are not built yet. Review the components on the{" "}
          <Link href={href("designSystem", lang)}>design system page</Link>.
        </p>
      </div>
    </section>
  );
}
