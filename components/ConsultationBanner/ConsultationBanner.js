import Image from "next/image";
import Button from "@/components/Button/Button";
import ProgressiveBlur, { blurLayers } from "@/components/ProgressiveBlur/ProgressiveBlur";
import styles from "./ConsultationBanner.module.css";

/* light tone: Figma progressive background blur (radius 28.3), none at the bottom, full near the top */
const LIGHT_BLUR = blurLayers(14.15, -3.6, 83.4);

/**
 * Full-width photo banner: blurred photo, title, short text and a white button
 * (Figma "Frame 67": "Let's talk through your options").
 *
 * tone
 *   "dark"   darkened photo, white text (Mission page)
 *   "light"  photo fading into the page colour, brand title, black text (About page)
 *
 *   <ConsultationBanner tone="light" image="/images/…" title="…" text="…" buttonLabel="…" href="/kontakt" />
 */
export default function ConsultationBanner({ image, title, text, buttonLabel, href, tone = "dark", headingLevel = 2, className = "" }) {
  const Heading = `h${headingLevel}`;
  return (
    <section className={`${styles.banner} ${styles[tone]} ${className}`}>
      <div className={styles.photo} aria-hidden="true">
        <Image src={image} alt="" fill sizes="100vw" className={styles.image} />
      </div>
      {tone === "light" && <ProgressiveBlur angle="0deg" layers={LIGHT_BLUR} />}
      <div className={styles.overlay}>
        <Heading className={styles.title}>{title}</Heading>
        <p className={styles.text}>{text}</p>
        <Button href={href} variant="outline-light" className={styles.button}>
          {buttonLabel}
        </Button>
      </div>
    </section>
  );
}
