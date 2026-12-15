import Divider from "@/components/Divider/Divider";
import Logo from "@/components/Logo/Logo";
import styles from "./PageHead.module.css";

/** Head of the pages Figma has no design for (site map, legal pages, feedback): monogram divider, title, one text. */
export default function PageHead({ title, text }) {
  return (
    <div className={styles.head}>
      <Divider className={styles.divider}>
        <Logo variant="monogram" width={54} alt="" />
      </Divider>
      <h1 className={`title-main ${styles.title}`}>{title}</h1>
      <p className={`content-main ${styles.text}`}>{text}</p>
    </div>
  );
}
