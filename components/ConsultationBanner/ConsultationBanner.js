import Image from "next/image";
import Button from "@/components/Button/Button";
import styles from "./ConsultationBanner.module.css";

/**
 * Full-width photo banner with a blurred, darkened overlay, a title, a short
 * text and a white button (Figma "Frame 67": "Let's talk through your options").
 *
 *   <ConsultationBanner image="/images/…" title="…" text="…" buttonLabel="…" href="/kontakt" />
 */
export default function ConsultationBanner({ image, title, text, buttonLabel, href, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <section className={styles.banner}>
      <Image src={image} alt="" fill sizes="100vw" className={styles.image} />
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
