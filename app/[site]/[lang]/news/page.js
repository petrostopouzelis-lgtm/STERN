import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { isStaticExport } from "@/lib/static-export";
import { getNewsContent, getPosts } from "@/content/news";
import LiveNewsList from "./LiveNewsList";
import NewsList from "./NewsList";
import styles from "./page.module.css";

/* News page (Figma "STERN News Page - Standard PC"). Text: content/news.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getNewsContent(lang), await getBrand());
  return pageMetadata({ route: "news", lang, title: t.metaTitle, description: t.intro });
}

export default async function NewsPage({ params }) {
  const { lang } = await params;
  const t = brandText(getNewsContent(lang), await getBrand());
  const list = { empty: t.empty, by: t.by, button: t.button };

  return (
    <>
      <section className={`container ${styles.intro}`} aria-labelledby="news-title">
        <div>
          <p className={`header-secondary ${styles.eyebrow}`}>{t.eyebrow}</p>
          <h1 id="news-title" className="title-secondary">
            {t.title}
          </h1>
        </div>
        <p className="content-main">{t.intro}</p>
      </section>

      {isStaticExport ? <LiveNewsList t={list} lang={lang} /> : <NewsList posts={await getPosts(lang)} t={list} lang={lang} />}
    </>
  );
}
