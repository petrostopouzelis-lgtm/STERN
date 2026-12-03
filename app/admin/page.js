import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { getCollection } from "@/lib/store";
import { href } from "@/lib/routes";
import { formatDate } from "@/content/news";
import AdminBar from "./_components/AdminBar";
import DeleteButton from "./_components/DeleteButton";
import { deleteJob, deleteNews } from "./actions";

export const instant = false; // behind the login, rendered per request

export const metadata = { title: "Übersicht / Overview" };

/* /admin: all news posts and jobs, newest first. Figma mockups are striped yellow. */

function ItemList({ items, route, onDelete, empty }) {
  if (!items.length) return <p className="admin-empty">{empty}</p>;
  return (
    <ul className="admin-list">
      {items.map((item) => (
        <li key={item.slug} className={`admin-item ${item.mock ? "admin-item--mock" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail */}
          <img src={item.image} alt="" className="admin-thumb" />
          <div className="admin-item-text">
            {item.mock && <span className="admin-badge">Mockup aus Figma – vor dem Livegang löschen / Figma mockup – delete before launch</span>}
            <span className="admin-item-title">{item.de.title}</span>
            <span className="admin-meta" lang="en">
              {item.en.title}
            </span>
            <span className="admin-meta">
              {formatDate(item.date, "de")}
              {item.author && ` · ${item.author}`} · /{item.slug}
            </span>
          </div>
          <div className="admin-actions">
            <a href={href(route, "de", item.slug)} target="_blank" rel="noreferrer" className="admin-button admin-button--ghost">
              DE ↗
            </a>
            <a href={href(route, "en", item.slug)} target="_blank" rel="noreferrer" className="admin-button admin-button--ghost">
              EN ↗
            </a>
            <DeleteButton action={onDelete} slug={item.slug} title={item.de.title} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function AdminPage({ searchParams }) {
  await requireAdmin();
  const { saved } = await searchParams;
  const [news, jobs] = await Promise.all([getCollection("news"), getCollection("jobs")]);
  const mocks = news.filter((item) => item.mock).length + jobs.filter((item) => item.mock).length;

  return (
    <>
      <AdminBar />
      <main className="admin-wrap">
        {saved && (
          <p className="admin-notice admin-notice--ok" role="status">
            Gespeichert und auf der Website veröffentlicht. / Saved and published on the website.
          </p>
        )}
        {mocks > 0 && (
          <p className="admin-notice admin-notice--warn">
            <strong>
              {mocks} Mockup-{mocks === 1 ? "Eintrag" : "Einträge"} aus Figma {mocks === 1 ? "ist" : "sind"} noch online (gelb gestreift).
            </strong>{" "}
            Vor dem Livegang löschen. / <strong>{mocks} Figma mockup item(s) still live (striped yellow).</strong> Delete before launch.
          </p>
        )}

        <section className="admin-section" aria-labelledby="admin-news">
          <div className="admin-section-head">
            <h2 id="admin-news">News ({news.length})</h2>
            <Link href="/admin/news/new" className="admin-button">
              + Neuer Beitrag / New post
            </Link>
          </div>
          <ItemList items={news} route="news" onDelete={deleteNews} empty="Noch keine Beiträge. / No posts yet." />
        </section>

        <section className="admin-section" aria-labelledby="admin-jobs">
          <div className="admin-section-head">
            <h2 id="admin-jobs">Stellen / Jobs ({jobs.length})</h2>
            <Link href="/admin/careers/new" className="admin-button">
              + Neue Stelle / New job
            </Link>
          </div>
          <ItemList items={jobs} route="careers" onDelete={deleteJob} empty="Keine offenen Stellen. / No open jobs." />
        </section>
      </main>
    </>
  );
}
