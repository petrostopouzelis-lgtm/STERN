import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getNewsContent, getPosts, formatDate } from "@/content/news";
import PostCard from "@/components/PostCard/PostCard";
import EmptyState from "@/components/EmptyState/EmptyState";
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
  const posts = await getPosts(lang);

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

      {posts.length === 0 && (
        <div className={`container ${styles.posts}`}>
          <EmptyState icon="news" title={t.empty.title} text={t.empty.text} button={{ label: t.empty.button, href: href("contact", lang) }} />
        </div>
      )}

      {posts.length > 0 && (
        <ul className={`container ${styles.posts}`}>
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard
                layout="horizontal"
                id={`post-${post.slug}`}
                headingLevel="h2"
                image={post.image}
                title={post.title}
                author={`${t.by} ${post.author}`}
                date={formatDate(post.date, lang)}
                dateTime={post.date}
                excerpt={post.excerpt}
                href={href("news", lang, post.slug)}
                buttonLabel={t.button}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
