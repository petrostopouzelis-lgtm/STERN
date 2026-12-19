import Image from "next/image";
import Icon from "@/components/Icon/Icon";
import Button from "@/components/Button/Button";
import Tag from "@/components/Tag/Tag";
import styles from "./PostCard.module.css";

/**
 * News / job post card (Figma "blog post card pc").
 * layout: "vertical" (image on top) | "horizontal" (image on the left)
 *         | "split" (vertical, but horizontal on tablets: Careers job cards)
 * id: heading id; the button is described by it, so the six "Learn More"
 *     links can be told apart by screen readers
 * tag: { label, tone } small label on the photo (Careers: job or internship; not in Figma)
 * dateTime: machine-readable date for <time> (date is the text shown)
 */
export default function PostCard({
  layout = "vertical",
  image,
  imageAlt = "",
  tag,
  title,
  author,
  date,
  dateTime,
  excerpt,
  id,
  href,
  buttonLabel,
  headingLevel = "h3",
}) {
  const Heading = headingLevel;
  return (
    <article className={`${styles.card} ${styles[layout]}`}>
      <div className={styles.media}>
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 767px) 100vw, 524px" className={styles.image} />
        {tag && (
          <Tag tone={tag.tone} className={styles.tag}>
            {tag.label}
          </Tag>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.text}>
          <Heading id={id} className={styles.title}>
            {title}
          </Heading>
          {(author || date) && (
            <p className={styles.meta}>
              {author && <span>{author}</span>}
              {author && date && <Icon name="dot" />}
              {date && <time dateTime={dateTime}>{date}</time>}
            </p>
          )}
          <p className={styles.excerpt}>{excerpt}</p>
        </div>
        <Button href={href} className={styles.button} aria-describedby={id}>
          {buttonLabel}
        </Button>
      </div>
    </article>
  );
}
