import { formatDate } from "@/lib/format-date";
import { href } from "@/lib/routes";
import EmptyState from "@/components/EmptyState/EmptyState";
import PostCard from "@/components/PostCard/PostCard";
import styles from "./page.module.css";

/** The cards on the News page, or the empty state. t: { empty, by, button } (content/news.js) */
export default function NewsList({ posts, t, lang }) {
  if (!posts.length)
    return (
      <div className={`container ${styles.posts}`}>
        <EmptyState icon="news" title={t.empty.title} text={t.empty.text} button={{ label: t.empty.button, href: href("contact", lang) }} />
      </div>
    );

  return (
    <ul className={`container ${styles.posts}`}>
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard
            layout="horizontal"
            id={`post-${post.slug}`}
            headingLevel="h2"
            image={post.image}
            title={post.title}
            author={post.author && `${t.by} ${post.author}`}
            date={formatDate(post.date, lang)}
            dateTime={post.date}
            excerpt={post.excerpt}
            href={href("news", lang, post.slug)}
            buttonLabel={t.button}
          />
        </li>
      ))}
    </ul>
  );
}
