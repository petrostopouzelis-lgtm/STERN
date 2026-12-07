import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import Image from "next/image";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { articleLd, breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getNewsContent, getPost, getPosts, getPostSlugs, formatDate } from "@/content/news";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import Icon from "@/components/Icon/Icon";
import PostCard from "@/components/PostCard/PostCard";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import RichText from "@/components/RichText/RichText";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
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
      <article className={styles.article} aria-labelledby="post-title">
        <header className={`container ${styles.head}`}>
          <div className={styles.photo}>
            <Image src={post.image} alt="" fill priority sizes="(max-width: 767px) 100vw, 350px" className={styles.image} />
          </div>
          <div className={styles.headText}>
            <p className={`header-secondary ${styles.eyebrow}`}>{t.eyebrow}</p>
            <h1 id="post-title" className="title-secondary">
              {post.title}
            </h1>
            <p className={styles.lead}>{post.lead || post.excerpt}</p>
            <p className={styles.meta}>
              <span>
                {t.by} {post.author}
              </span>
              <Icon name="dot" />
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            </p>
          </div>
        </header>

        <div className={`container ${styles.main}`}>
          <div className={styles.body}>
            <RichText text={post.body} />
          </div>
          <PostSidebar title={s.title} groups={await getSidebarGroups(lang)} className={styles.sidebar} />
        </div>
      </article>

      {/* Read more: the two newest other posts */}
      <section className={`container ${styles.more}`} aria-labelledby="post-more">
        <h2 id="post-more" className="title-secondary">
          {t.readMore}
        </h2>
        <ul className={styles.moreCards}>
          {others.slice(0, 2).map((p) => (
            <li key={p.slug}>
              <PostCard
                id={`more-${p.slug}`}
                image={p.image}
                title={p.title}
                author={`${t.by} ${p.author}`}
                date={formatDate(p.date, lang)}
                dateTime={p.date}
                excerpt={p.excerpt}
                href={href("news", lang, p.slug)}
                buttonLabel={t.button}
              />
            </li>
          ))}
        </ul>
      </section>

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
