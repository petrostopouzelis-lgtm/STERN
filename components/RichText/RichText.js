import { parseInline, parseRichText } from "@/lib/rich-text";
import styles from "./RichText.module.css";

const Inline = ({ text }) =>
  parseInline(text).map((span, i) =>
    span.mark ? (
      <strong key={i} className={styles.mark}>
        {span.text}
      </strong>
    ) : (
      span.text
    )
  );

/**
 * Post text from /admin (lib/rich-text.js): paragraphs, headings in the brand
 * colour (as the topic titles on the rights pages), lists with the round
 * gradient bullet (BulletList) and highlighted words (pc/content/highlighted).
 * Renders the blocks only; spacing between them comes from the parent (gap or
 * margins), so it drops into the existing post bodies.
 *   text:  stored text, or blocks: an array of block texts (job intro)
 */
export default function RichText({ text, blocks }) {
  const parsed = blocks ? blocks.flatMap((block) => parseRichText(block)) : parseRichText(text);
  return parsed.map((block, i) =>
    block.type === "h" ? (
      <h2 key={i} className={`header-secondary ${styles.heading}`}>
        <Inline text={block.text} />
      </h2>
    ) : block.type === "ul" ? (
      <ul key={i} className={styles.list}>
        {block.items.map((item, j) => (
          <li key={j} className={styles.item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i}>
        <Inline text={block.text} />
      </p>
    )
  );
}
