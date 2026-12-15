import { template, templateParams } from "@/lib/post-template";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd } from "@/lib/structured-data";
import { getCarePostsContent } from "@/content/care-posts";
import { getServicesContent } from "@/content/services";
import { getSidebarContent } from "@/content/sidebar";
import ConsultationBanner from "@/components/ConsultationBanner/ConsultationBanner";
import JsonLd from "@/components/JsonLd/JsonLd";
import PostNoScript from "@/components/PostNoScript/PostNoScript";
import LiveCarePost from "./LiveCarePost";
import styles from "../../news/[slug]/page.module.css";

/* Care service post in the static build: one page for every service
   (lib/post-template.js). The Node build uses page.node.js. */

export const generateStaticParams = templateParams;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata({ route: "services", rest: template.slug, lang, title: template.title, description: template.description, image: template.image });
}

export default async function CarePostTemplate({ params }) {
  const { lang } = await params;
  const services = getServicesContent(lang);
  const url = href("services", lang, template.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
          { name: services.metaTitle, path: href("services", lang) },
          { name: template.title, path: url },
        ])}
      />
      <PostNoScript />
      <LiveCarePost t={getCarePostsContent(lang)} s={getSidebarContent(lang)} lang={lang} />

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
