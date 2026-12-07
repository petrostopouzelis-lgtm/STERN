import { getRightsPost } from "@/content/rights";
import { pageMetadata } from "@/lib/seo";
import RightsPost from "@/components/RightsPost/RightsPost";

/* Figma "Discover your care rights as a care receiver post"; text: content/rights.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const post = getRightsPost("careReceiverRights", lang);
  return pageMetadata({ route: "careReceiverRights", lang, title: post.title, description: post.lead, image: post.image, type: "article", published: post.date });
}

export default async function CareReceiverRightsPage({ params }) {
  const { lang } = await params;
  return <RightsPost route="careReceiverRights" lang={lang} />;
}
