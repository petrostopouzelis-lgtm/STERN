import { getBrand } from "@/lib/brand";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/seo";
import { getLegalText, getLegalUi, isReviewed, legalUpdated } from "@/content/legal";
import PageHead from "@/components/PageHead/PageHead";
import LegalText from "./LegalText";
import styles from "./LegalPage.module.css";

/** Pages with more sections than this get a list of contents. */
const CONTENTS_FROM = 11;

/** Metadata of a legal page. Drafts (config/legal.js) stay out of search engines. */
export async function legalMetadata(route, params) {
  const { lang } = await params;
  const brand = await getBrand();
  const t = getLegalText(route, brand, lang);
  return pageMetadata({ route, lang, title: t.metaTitle, description: t.lead, noindex: !isReviewed(brand) });
}

/**
 * Legal page (privacy, cookies, legal notice, accessibility): not in Figma.
 * Text: content/legal/*.js, facts: config/legal.js and config/brands.js.
 */
export default async function LegalPage({ route, params }) {
  const { lang } = await params;
  const brand = await getBrand();
  const t = getLegalText(route, brand, lang);
  const ui = getLegalUi(lang);
  const id = (i) => `section-${i + 1}`;

  return (
    <div className={`container ${styles.page}`}>
      <PageHead title={t.title} text={t.lead} />

      <div className={styles.text}>
        {!isReviewed(brand) && (
          <p className={styles.draft} role="note">
            <strong>{ui.draftTitle}:</strong> {ui.draft}
          </p>
        )}

        {t.sections.length >= CONTENTS_FROM && (
          <nav className={styles.contents} aria-labelledby="legal-contents">
            <h2 id="legal-contents" className="header-secondary">
              {ui.contents}
            </h2>
            <ol>
              {t.sections.map((section, i) => (
                <li key={section.title}>
                  <a href={`#${id(i)}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {t.sections.map((section, i) => (
          <section key={section.title} id={id(i)} className={styles.section} aria-labelledby={`${id(i)}-title`}>
            <h2 id={`${id(i)}-title`} className="header-main">
              {section.title}
            </h2>
            <LegalText blocks={section.body} gapLabel={ui.gap} />
          </section>
        ))}

        <p className={styles.updated}>
          {ui.updated} <time dateTime={legalUpdated(brand)}>{formatDate(legalUpdated(brand), lang)}</time>
        </p>
      </div>
    </div>
  );
}
