import { href } from "@/lib/routes";
import ServiceCard from "@/components/ServiceCard/ServiceCard";
import styles from "./page.module.css";

/**
 * The care services on the Services page: title and summary of each service
 * post; the icon side alternates (left, right, left …).
 *   linked: with the button to the post (its page can be switched off in /admin/care)
 *   pending: the text may still change, so it stays invisible (page.module.css)
 */
export default function ServiceCards({ posts, button, linked, lang, pending = false }) {
  return (
    <ul className={styles.cards} data-pending={pending || undefined}>
      {posts.map((post, i) => (
        <li key={post.slug}>
          <ServiceCard
            id={`service-${post.slug}`}
            icon={post.icon}
            title={post.title}
            text={post.excerpt}
            buttonLabel={button}
            href={linked ? href("services", lang, post.slug) : undefined}
            iconSide={i % 2 ? "end" : "start"}
          />
        </li>
      ))}
    </ul>
  );
}
