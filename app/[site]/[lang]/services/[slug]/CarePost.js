import Image from "next/image";
import { href } from "@/lib/routes";
import PostCard from "@/components/PostCard/PostCard";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import RichText from "@/components/RichText/RichText";
// same layout as a news post (no Figma design of its own): the news post styles
import styles from "../../news/[slug]/page.module.css";

/**
 * A care service post and the next two services.
 *   post, others: in one language (lib/localize.js); groups: the sidebar's links
 *   t: { eyebrow, readMore, button } (content/care-posts.js)
 */
export default function CarePost({ post, others, groups, t, sidebarTitle, lang }) {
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
          </div>
        </header>

        <div className={`container ${styles.main}`}>
          <div className={styles.body}>
            <RichText text={post.body} />
          </div>
          <PostSidebar title={sidebarTitle} groups={groups} className={styles.sidebar} />
        </div>
      </article>

      <section className={`container ${styles.more}`} aria-labelledby="post-more">
        <h2 id="post-more" className="title-secondary">
          {t.readMore}
        </h2>
        <ul className={styles.moreCards}>
          {others.map((p) => (
            <li key={p.slug}>
              <PostCard
                id={`more-${p.slug}`}
                image={p.image}
                title={p.title}
                excerpt={p.excerpt}
                href={href("services", lang, p.slug)}
                buttonLabel={t.button}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
