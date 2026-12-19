import Image from "next/image";
import ProgressiveBlur, { blurLayers } from "@/components/ProgressiveBlur/ProgressiveBlur";
import styles from "./Hero.module.css";

/* page variant: Figma progressive background blur, radius 0 -> 20 from 24.7% to 87.25% */
const PAGE_BLUR = blurLayers(10, 24.7, 87.25);

/**
 * Full-width photo hero (Figma "Frame 5" on the home page).
 * The photo is darkened and fades into the page background at the bottom.
 * A progressive blur sits on top: light near the top, strongest at the bottom.
 *
 *   title    array of lines (each line is its own line break in Figma)
 *   lead     bold line between title and text (Services page; not in Figma)
 *   text     lead paragraph
 *   actions  buttons
 *   variant  "home"  749px tall, darkened photo (home page)
 *            "page"  shorter page header, photo not darkened (Services page, Figma "Frame 87")
 */
export default function Hero({ image, title, lead, text, actions, variant = "home", className = "" }) {
  return (
    <section className={`${styles.hero} ${styles[variant]} ${lead ? styles.withLead : ""} ${className}`}>
      <div className={styles.media} aria-hidden="true">
        <Image src={image} alt="" fill priority sizes="100vw" className={styles.image} />
        <div className={styles.overlay} />
        {variant === "page" ? (
          <ProgressiveBlur layers={PAGE_BLUR} />
        ) : (
          <div className={styles.blur}>
            {[1, 2, 3, 4, 5].map((step) => (
              <span key={step} />
            ))}
          </div>
        )}
      </div>
      <div className={`container ${styles.content}`}>
        <h1 className={`title-main ${styles.title}`}>
          {title.map((line, i) => (
            <span key={i} className={styles.line}>
              {line}
            </span>
          ))}
        </h1>
        {lead && <p className={`${styles.text} ${styles.lead}`}>{lead}</p>}
        {text && <p className={styles.text}>{text}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
