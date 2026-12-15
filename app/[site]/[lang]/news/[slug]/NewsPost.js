import Image from "next/image";
import { formatDate } from "@/lib/format-date";
import { href } from "@/lib/routes";
import Icon from "@/components/Icon/Icon";
import PostCard from "@/components/PostCard/PostCard";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import RichText from "@/components/RichText/RichText";
import styles from "./page.module.css";

/**
 * A news post and the two newest other posts (Figma "STERN news post").
 *   post, others: in one language (lib/localize.js); groups: the sidebar's links
 *   t: { eyebrow, by, readMore, button } (content/news.js)
 */
export default function NewsPost({ post, others, groups, t, sidebarTitle, lang }) {
  return (
    <>
      <article className={styles.article} aria-labelledby="post-title">
        <header className={`container ${styles.head}`}>
          <div className={styles.photo}>
            <Image src={post.image} alt="" fill priority sizes="(max-width: 767px) 100vw, 350px" className={styles.image} />
          </div>
          <div className={styles.headText}>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.eyebrow}</p>
            <h1 id="post-title" className="title-secondary">
              {post.title}
            </h1>
            <p className={styles.lead}>{post.lead || post.excerpt}</p>
            <p className={styles.meta}>
              {post.author && (
                <>
                  <span>
                    {t.by} {post.author}
                  </span>
                  <Icon name="dot" />
                </>
              )}
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            </p>
          </div>
        </header>

        <div className={`container ${styles.main}`}>
          <div className={styles.body}>
            <RichText text={post.body} />
          </div>
          <PostSidebar title={sidebarTitle} groups={groups} className={styles.sidebar} />
        </div>
      </article>

      {/* Read more: the two newest other posts */}
      <section className={`container ${styles.more}`} aria-labelledby="post-more">
        <h2 id="post-more" className="title-secondary">
          {t.readMore}
        </h2>
        <ul className={styles.moreCards}>
          {others.slice(0, 2).map((p) => (
            <li key={p.slug}>
              <PostCard
                id={`more-${p.slug}`}
                image={p.image}
                title={p.title}
                author={p.author && `${t.by} ${p.author}`}
                date={formatDate(p.date, lang)}
                dateTime={p.date}
                excerpt={p.excerpt}
                href={href("news", lang, p.slug)}
                buttonLabel={t.button}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
