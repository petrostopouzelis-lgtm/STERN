import { notFound } from "next/navigation";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";
import JsonLd from "@/components/JsonLd/JsonLd";
import { CARE_POSTS, getCarePost, getCarePosts, getCarePostsContent, servicePagesOpen } from "@/content/care-posts";
import { getServicesContent } from "@/content/services";
import { getSidebarContent, getSidebarGroups } from "@/content/sidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import CarePost from "./CarePost";
import styles from "../../news/[slug]/page.module.css";

/* Care service post (one per card on the Services page). Text: /admin, seeded
   from content/care-posts.js. The slugs are fixed, all prerendered; any other
   slug shows the 404 page, and so do all of them while the pages are switched
   off in /admin/care. */

export const instant = false;

export function generateStaticParams() {
  return CARE_POSTS.map(({ slug }) => ({ slug }));
}

const findPost = async (slug, lang) => ((await servicePagesOpen()) ? getCarePost(slug, lang) : null);

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const post = await findPost(slug, lang);
  return post ? pageMetadata({ route: "services", rest: slug, lang, title: post.title, description: post.excerpt, image: post.image }) : {};
}

export default async function CarePostPage({ params }) {
  const { lang, slug } = await params;
  const post = await findPost(slug, lang);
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
      <CarePost post={post} others={others} groups={await getSidebarGroups(lang)} t={t} sidebarTitle={s.title} lang={lang} />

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
