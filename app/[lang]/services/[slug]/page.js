import Image from "next/image";
import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { CARE_POSTS, getCarePost, getCarePosts, getCarePostsContent } from "@/content/care-posts";
import { getServicesContent } from "@/content/services";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import PostCard from "@/components/PostCard/PostCard";
import PostSidebar from "@/components/PostSidebar/PostSidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
// same layout as a news post (no Figma design of its own): the news post styles
import styles from "../../news/[slug]/page.module.css";

/* Care service post (one per card on the Services page). Text: /admin, seeded
   from content/care-posts.js. The six slugs are fixed, all prerendered; any other
   slug shows the 404 page. */

export const instant = false;

export function generateStaticParams() {
  return CARE_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = await getCarePost(slug, lang);
  return post ? pageMetadata({ route: "services", rest: slug, lang, title: post.title, description: post.excerpt, image: post.image }) : {};
}

export default async function CarePostPage({ params }) {
  const { lang, slug } = await params;
  const post = await getCarePost(slug, lang);
  if (!post) notFound();

  const t = getCarePostsContent(lang);
  const services = getServicesContent(lang);
  const s = getSidebarContent(lang);
  const all = await getCarePosts(lang);
  // the next two services, in card order (wrapping round)
  const index = all.findIndex((p) => p.slug === slug);
  const others = [1, 2].map((n) => all[(index + n) % all.length]);
  const url = href("services", lang, slug);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
          { name: services.metaTitle, path: href("services", lang) },
          { name: post.title, path: url },
        ])}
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
          </div>
        </header>

        <div className={`container ${styles.main}`}>
          <div className={styles.body}>
            {post.body?.split("\n\n").map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
          </div>
          <PostSidebar title={s.title} groups={await getSidebarGroups(lang)} className={styles.sidebar} />
        </div>
      </article>

      <section className={`container ${styles.more}`} aria-labelledby="post-more">
        <h2 id="post-more" className="title-secondary">
          {t.readMore}
        </h2>
        <ul className={styles.moreCards}>
          {others.map((p) => (
            <li key={p.slug}>
              <PostCard
                id={`more-${p.slug}`}
                image={p.image}
                title={p.title}
                excerpt={p.excerpt}
                href={href("services", lang, p.slug)}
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
        title={services.banner.title}
        text={services.banner.text}
        buttonLabel={services.banner.button}
        href={href("contact", lang)}
      />
    </>
  );
}
