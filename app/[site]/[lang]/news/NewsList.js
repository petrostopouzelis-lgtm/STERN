import { formatDate } from "@/lib/format-date";
import { href } from "@/lib/routes";
import CtaCard from "@/components/CtaCard/CtaCard";
import EmptyState from "@/components/EmptyState/EmptyState";
import PostCard from "@/components/PostCard/PostCard";
import styles from "./page.module.css";

/* the home page's closing cards, under the empty state */
const CARDS = [
  { route: "services", icon: "additional-services", tone: "primary" },
  { route: "resources", icon: "news", tone: "pale" },
  { route: "careers", icon: "consultation", tone: "blue" },
];

/** The cards on the News page, or while there are none: the empty state and where to go meanwhile (not in Figma). t: { empty, by, button } (content/news.js) */
export default function NewsList({ posts, t, lang }) {
  if (!posts.length)
    return (
      <div id="news-empty" className={`container ${styles.posts} ${styles.empty}`}>
        <EmptyState icon="news" title={t.empty.title} text={t.empty.text} button={{ label: t.empty.button, href: href("contact", lang) }} />
        <section className={styles.meanwhile} aria-labelledby="news-meanwhile">
          <h2 id="news-meanwhile" className="header-main">
            {t.empty.meanwhile}
          </h2>
          <div className={styles.cards}>
            {CARDS.map(({ route, icon, tone }) => (
              <CtaCard key={route} icon={icon} tone={tone} text={t.empty.cards[route].text} buttonLabel={t.empty.cards[route].button} href={href(route, lang)} />
            ))}
          </div>
        </section>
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
