import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { template, templateParams } from "@/lib/post-template";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { articleLd, breadcrumbLd } from "@/lib/structured-data";
import { getNewsContent } from "@/content/news";
import { getSidebarContent } from "@/content/sidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import JsonLd from "@/components/JsonLd/JsonLd";
import PostNoScript from "@/components/PostNoScript/PostNoScript";
import LiveNewsPost from "./LiveNewsPost";
import styles from "./page.module.css";

/* News post in the static build: one page for every post (lib/post-template.js).
   The Node build uses page.node.js. */

export const generateStaticParams = templateParams;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata({ route: "news", rest: template.slug, lang, title: template.title, description: template.description, image: template.image, type: "article", published: template.date });
}

export default async function NewsPostTemplate({ params }) {
  const { lang } = await params;
  const t = brandText(getNewsContent(lang), await getBrand());
  const url = href("news", lang, template.slug);

  return (
    <>
      <JsonLd
        data={[
          articleLd({ type: "NewsArticle", url, title: template.title, description: template.excerpt, image: template.image, date: template.date, author: template.author, lang }),
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
            { name: t.metaTitle, path: href("news", lang) },
            { name: template.title, path: url },
          ]),
        ]}
      />
      <PostNoScript />
      <LiveNewsPost t={{ eyebrow: t.eyebrow, by: t.by, readMore: t.readMore, button: t.button }} s={getSidebarContent(lang)} lang={lang} />

      <ConsultationBanner
        tone="light"
        className={styles.banner}
        image="/images/shared/consultation-banner.png"
        title={t.banner.title}
        text={t.banner.text}
        buttonLabel={t.banner.button}
        href={href("contact", lang)}
      />
    </>
  );
}
