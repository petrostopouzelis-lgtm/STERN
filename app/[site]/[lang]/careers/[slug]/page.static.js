import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { template, templateParams } from "@/lib/post-template";
import { href } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbLd, jobPostingLd } from "@/lib/structured-data";
import { getCareersContent } from "@/content/careers";
import { getSidebarContent } from "@/content/sidebar";
import JsonLd from "@/components/JsonLd/JsonLd";
import PostNoScript from "@/components/PostNoScript/PostNoScript";
import LiveJobPost from "./LiveJobPost";

/* Job post in the static build: one page for every job (lib/post-template.js).
   The Node build uses page.node.js. */

export const generateStaticParams = templateParams;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMetadata({ route: "careers", rest: template.slug, lang, title: template.title, description: template.description, image: template.image });
}

export default async function JobPostTemplate({ params }) {
  const { lang } = await params;
  const brand = await getBrand();
  const t = brandText(getCareersContent(lang), brand);
  const url = href("careers", lang, template.slug);

  return (
    <>
      <JsonLd
        data={[
          jobPostingLd({ url, title: template.title, description: template.bodyHtml, date: template.date }),
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Startseite", path: href("home", lang) },
            { name: t.metaTitle, path: href("careers", lang) },
            { name: template.title, path: url },
          ]),
        ]}
      />
      <PostNoScript />
      <LiveJobPost
        company={{ name: (lang === "en" && brand.companyNameEn) || brand.companyName, street: brand.contact.street, city: brand.contact.city }}
        t={{ post: t.post, by: t.by, kinds: t.kinds }}
        s={getSidebarContent(lang)}
        lang={lang}
      />
    </>
  );
}
