import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { articleLd, breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getNewsContent, getPost, getPosts, getPostSlugs } from "@/content/news";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import NewsPost from "./NewsPost";
import styles from "./page.module.css";

/* News post (Figma "STERN news post - Standard PC"). Text: content/news.js */

/* Every post is prerendered (generateStaticParams). The slug is still URL data on a
   client navigation between posts, so the dev-only instant-navigation check is
   switched off here instead of adding a loading state no one would see. */
export const instant = false;

export async function generateStaticParams() {
  const slugs = (await getPostSlugs()).map(({ slug }) => ({ slug }));
  // at least one entry is needed for the build; an unknown slug shows the 404 page
  return slugs.length ? slugs : [{ slug: "none" }];
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = await getPost(slug, lang);
  return post
    ? pageMetadata({ route: "news", rest: slug, lang, title: post.title, description: post.excerpt, image: post.image, type: "article", published: post.date })
    : {};
}

export default async function NewsPostPage({ params }) {
  const { lang, slug } = await params;
  const post = await getPost(slug, lang);
  if (!post) notFound();

  const t = brandText(getNewsContent(lang), await getBrand());
  const s = getSidebarContent(lang);
  const all = await getPosts(lang);
  const others = all.filter((p) => p.slug !== slug);
  const url = href("news", lang, slug);

  return (
    <>
      <JsonLd
        data={[
          articleLd({ type: "NewsArticle", url, title: post.title, description: post.excerpt, image: post.image, date: post.date, author: post.author, lang }),
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
            { name: t.metaTitle, path: href("news", lang) },
            { name: post.title, path: url },
          ]),
        ]}
      />
      <NewsPost post={post} others={others} groups={await getSidebarGroups(lang)} t={{ eyebrow: t.eyebrow, by: t.by, readMore: t.readMore, button: t.button }} sidebarTitle={s.title} lang={lang} />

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
