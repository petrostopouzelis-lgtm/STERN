import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getResourcesContent } from "@/content/resources";
import Button from "@/components/Button/Button";
import PageHead from "@/components/PageHead/PageHead";
import Panel from "@/components/Panel/Panel";
import styles from "./page.module.css";

/* Forms and downloads, in the header's Resources menu (not in Figma). Text and links: content/resources.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getResourcesContent(lang);
  return pageMetadata({ route: "resources", lang, title: t.metaTitle, description: t.text });
}

export default async function ResourcesPage({ params }) {
  const { lang } = await params;
  const t = getResourcesContent(lang);

  return (
    <div className={`container ${styles.page}`}>
      <PageHead title={t.title} text={t.text} />
      <ul className={styles.forms}>
        {t.forms.map((form) => (
          <li key={form.id}>
            <Panel padding="small" className={styles.form}>
              <div className={styles.text}>
                <h2 id={`form-${form.id}`} className={styles.title}>
                  {form.title}
                </h2>
                <p className={styles.meta}>
                  {form.issuer}, {form.pdf ? "PDF" : t.website}
                </p>
                <p className="content-main">{form.text}</p>
              </div>
              <Button href={form.href} target="_blank" rel="noopener noreferrer" size="secondary" aria-describedby={`form-${form.id}`}>
                {form.pdf ? t.openPdf : t.openSite}
                <span className="visually-hidden"> ({t.newTab})</span>
              </Button>
            </Panel>
          </li>
        ))}
      </ul>
      <div className={styles.note}>
        <p className="content-main">{t.note}</p>
        <Button href={href("contact", lang)}>{t.contact}</Button>
      </div>
    </div>
  );
}
