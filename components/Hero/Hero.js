import Image from "next/image";
import styles from "./Hero.module.css";

/**
 * Full-width photo hero (Figma "Frame 5" on the home page).
 * The photo is darkened and fades into the page background at the bottom.
 * A progressive blur sits on top: light near the top, strongest at the bottom.
 *
 *   title    array of lines (each line is its own line break in Figma)
 *   text     lead paragraph
 *   actions  buttons
 */
export default function Hero({ image, title, text, actions }) {
  return (
    <section className={styles.hero}>
      <div className={styles.media} aria-hidden="true">
        <Image src={image} alt="" fill priority sizes="100vw" className={styles.image} />
        <div className={styles.overlay} />
        <div className={styles.blur}>
          {[1, 2, 3, 4, 5].map((step) => (
            <span key={step} />
          ))}
        </div>
      </div>
      <div className={`container ${styles.content}`}>
        <h1 className={`title-main ${styles.title}`}>
          {title.map((line, i) => (
            <span key={i} className={styles.line}>
              {line}
            </span>
          ))}
        </h1>
        {text && <p className={styles.text}>{text}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
