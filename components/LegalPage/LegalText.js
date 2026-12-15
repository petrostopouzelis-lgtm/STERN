import { Fragment } from "react";
import Link from "@/components/Link/Link";
import styles from "./LegalPage.module.css";

const TOKEN = /\[\[(.+?)\]\]|\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*/g;

/** One line of legal text: [label](address), [[gap to fill in]] and **bold** (content/legal/index.js). */
export function Inline({ text, gapLabel }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [all, gap, label, address, bold] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (gap)
      parts.push(
        <mark className={styles.gap}>
          <span className="visually-hidden">{gapLabel} </span>[{gap}]
        </mark>
      );
    else if (bold) parts.push(<strong>{bold}</strong>);
    else parts.push(address.startsWith("/") ? <Link href={address}>{label}</Link> : <a href={address}>{label}</a>);
    last = match.index + all.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((part, i) => <Fragment key={i}>{part}</Fragment>);
}

/** The blocks of one section (see content/legal/index.js). */
export default function LegalText({ blocks, gapLabel }) {
  const inline = (text) => <Inline text={text} gapLabel={gapLabel} />;
  return blocks.map((block, i) => {
    if (Array.isArray(block))
      return (
        <ul key={i} className={styles.list}>
          {block.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>
      );
    if (block.facts)
      return (
        <dl key={i} className={styles.facts}>
          {block.facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{inline(value)}</dd>
            </div>
          ))}
        </dl>
      );
    if (block.box)
      return (
        <p key={i} className={styles.box}>
          {inline(block.box)}
        </p>
      );
    return <p key={i}>{inline(block)}</p>;
  });
}
