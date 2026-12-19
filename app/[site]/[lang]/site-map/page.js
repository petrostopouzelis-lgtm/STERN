import { partnersOf } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { homeUrlFor, pageMetadata } from "@/lib/seo";
import { siteMapGroups } from "@/lib/site-map";
import { isStaticExport } from "@/lib/static-export";
import { getAboutContent } from "@/content/about";
import { getCareContent } from "@/content/care";
import { getCareLinks } from "@/content/care-posts";
import { getJobs } from "@/content/careers";
import { getContactContent } from "@/content/contact";
import { getLocationsContent } from "@/content/locations";
import { getMissionContent } from "@/content/mission";
import { getPosts } from "@/content/news";
import { getResourcesContent } from "@/content/resources";
import { getServicesContent } from "@/content/services";
import { getSidebarContent } from "@/content/sidebar";
import { getSiteMapContent } from "@/content/site-map";
import { getDictionary } from "@/dictionaries";
import PageHead from "@/components/PageHead/PageHead";
import LiveSiteMap from "@/components/SiteMap/LiveSiteMap";
import SiteMap from "@/components/SiteMap/SiteMap";
import styles from "./page.module.css";

/* Site map, linked in the footer (not in Figma). Text: content/site-map.js, groups: lib/site-map.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getSiteMapContent(lang);
  return pageMetadata({ route: "sitemap", lang, title: t.metaTitle, description: t.text });
}

export default async function SiteMapPage({ params }) {
  const { lang } = await params;
  const t = getSiteMapContent(lang);
  const brand = await getBrand();
  const rights = getSidebarContent(lang);
  const care = await getCareLinks(lang);
  const { footer } = getDictionary(lang);

  const pages = {
    labels: {
      groups: t.groups,
      home: t.home,
      about: getAboutContent(lang).metaTitle,
      mission: getMissionContent(lang).metaTitle,
      careForMyself: getCareContent("myself", lang).metaTitle,
      careForLovedOne: getCareContent("lovedOne", lang).metaTitle,
      careReceiverRights: rights.careReceiverRights,
      careTakerRights: rights.careTakerRights,
      services: getServicesContent(lang).metaTitle,
      news: t.allNews,
      resources: getResourcesContent(lang).metaTitle,
      careers: t.allJobs,
      contact: getContactContent(lang).metaTitle,
      locations: getLocationsContent(lang).metaTitle,
      privacy: footer.privacy,
      cookies: footer.cookies,
      legalNotice: footer.legalNotice,
      accessibility: footer.accessibility,
      feedback: footer.feedback,
    },
    sites: partnersOf(brand).map((partner) => ({ label: t.site.replace("{town}", partner.town), href: homeUrlFor(partner, lang) })),
  };

  return (
    <div className={`container ${styles.page}`}>
      <PageHead title={t.title} text={t.text} />
      {isStaticExport ? (
        <LiveSiteMap {...pages} care={care} lang={lang} />
      ) : (
        <SiteMap groups={siteMapGroups({ ...pages, news: await getPosts(lang), jobs: await getJobs(lang), care, lang })} />
      )}
    </div>
  );
}
