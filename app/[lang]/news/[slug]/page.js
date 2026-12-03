import Image from "next/image";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { getNewsContent, getPost, getPosts, posts, formatDate } from "@/content/news";
import { getSidebarContent } from "@/content/sidebar";
import Icon from "@/components/Icon/Icon";
import PostCard from "@/components/PostCard/PostCard";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import styles from "./page.module.css";

/* News post (Figma "STERN news post - Standard PC"). Text: content/news.js */

/* Services in the "Care" group of the sidebar, linked to their card on the Services page */
const SERVICES = [
  ["treatmentCare", "treatment-care"],
  ["basicCare", "basic-care"],
  ["homeCare", "home-care"],
  ["domesticHelp", "domestic-help"],
  ["preventativeCare", "preventative-care"],
  ["additionalServices", "additional-services"],
];

/* Every post is prerendered (generateStaticParams). The slug is still URL data on a
   client navigation between posts, so the dev-only instant-navigation check is
   switched off here instead of adding a loading state no one would see. */
export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = getPost(slug, lang);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function NewsPostPage({ params }) {
  const { lang, slug } = await params;
  const post = getPost(slug, lang);
  if (!post) notFound();

  const t = getNewsContent(lang);
  const s = getSidebarContent(lang);
  const all = getPosts(lang);
  const others = all.filter((p) => p.slug !== slug);

  /* Figma: the 4 newest posts, the two rights pages and the six services */
  const sidebarGroups = [
    { title: s.news, links: all.slice(0, 4).map((p) => ({ label: p.title, href: href("news", lang, p.slug) })) },
    {
      title: s.consultation,
      links: [
        { label: s.careReceiverRights, href: href("careReceiverRights", lang) },
        { label: s.careTakerRights, href: href("careTakerRights", lang) },
      ],
    },
    {
      title: s.care,
      links: SERVICES.map(([key, id]) => ({ label: s.services[key], href: `${href("services", lang)}#service-${id}` })),
    },
  ];

  return (
    <>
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
            {post.body?.split("\n\n").map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>
          <PostSidebar title={s.title} groups={sidebarGroups} className={styles.sidebar} />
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
