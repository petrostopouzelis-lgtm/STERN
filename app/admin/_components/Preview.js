"use client";

import Button from "@/components/Button/Button";
import card from "@/components/PostCard/PostCard.module.css";
import Tag from "@/components/Tag/Tag";
import Icon from "./Icon";

/* German and English addresses of a post, as on the site (lib/routes.js) */
const PATHS = {
  news: { de: "aktuelles", en: "en/news" },
  jobs: { de: "karriere", en: "en/careers" },
  internships: { de: "karriere", en: "en/careers" },
  care: { de: "leistungen", en: "en/services" },
};

const longDate = (iso, lang) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "";
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
};

/* the meta description: whole words up to 160 characters (lib/seo.js describe) */
const snippet = (text) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 160) return clean;
  return `${clean.slice(0, 157).replace(/\s+\S*$/, "")} …`;
};

/**
 * What the post will look like: the card on the site (the site's own card
 * styles and button) and the result in Google, in the language being edited.
 */
export default function Preview({ kind, lang, title, excerpt, author, date, imageUrl, slug, siteUrl, siteName, t, cardButton, tag }) {
  const emptyTitle = t.form[`${kind}Name`] || t.form.previewTitle;
  const host = siteUrl.replace(/^https?:\/\//, "");
  const path = `${PATHS[kind][lang]}/${slug || "…"}`;

  return (
    <div className="ad-preview">
      <div className="ad-preview-head">
        <h2 className="ad-panel-title">{t.form.preview}</h2>
        <span className="ad-lang-tag">{lang.toUpperCase()}</span>
      </div>

      <p className="ad-preview-label">{t.form.previewCard}</p>
      {/* a picture of the card, not a working one */}
      <div className="ad-preview-card" inert>
        <article className={`${card.card} ${card.vertical}`} lang={lang}>
          <div className={card.media}>
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- local preview of a file not uploaded yet
              <img src={imageUrl} alt="" className={`${card.image} ad-preview-img`} />
            ) : (
              <div className="ad-preview-noimg">
                <Icon name="image" size={28} />
              </div>
            )}
            {tag && (
              <Tag tone={kind === "internships" ? "light" : "brand"} className={card.tag}>
                {tag}
              </Tag>
            )}
          </div>
          <div className={card.body}>
            <div className={card.text}>
              <h3 className={`${card.title} ${title ? "" : "ad-preview-placeholder"}`}>{title || emptyTitle}</h3>
              {(author || date) && (
                <p className={card.meta}>
                  {author && <span>{author}</span>}
                  {author && date && <span aria-hidden="true">•</span>}
                  {date && <time dateTime={date}>{longDate(date, lang)}</time>}
                </p>
              )}
              <p className={`${card.excerpt} ${excerpt ? "" : "ad-preview-placeholder"}`}>{excerpt || t.form.previewExcerpt}</p>
            </div>
            {cardButton && (
              <Button type="button" tabIndex={-1} size="secondary" className={card.button}>
                {cardButton}
              </Button>
            )}
          </div>
        </article>
      </div>

      <p className="ad-preview-label">{t.form.previewGoogle}</p>
      <div className="ad-serp" lang={lang}>
        <div className="ad-serp-site">
          <span className="ad-serp-favicon" aria-hidden="true">
            S
          </span>
          <span>
            <span className="ad-serp-name">{siteName}</span>
            <span className="ad-serp-url">
              {host} › {path.split("/").join(" › ")}
            </span>
          </span>
        </div>
        <p className="ad-serp-title">{(title || emptyTitle) + " | STERN"}</p>
        <p className="ad-serp-text">
          {date && <span className="ad-muted">{longDate(date, lang)} · </span>}
          {snippet(excerpt || t.form.previewExcerpt)}
        </p>
      </div>
    </div>
  );
}
