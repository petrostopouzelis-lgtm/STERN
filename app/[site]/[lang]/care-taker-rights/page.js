import { getRightsPost } from "@/content/rights";
import { pageMetadata } from "@/lib/seo";
import RightsPost from "@/components/RightsPost/RightsPost";

/* Figma "Discover your care rights as a care taker post"; text: content/rights.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const post = getRightsPost("careTakerRights", lang);
  return pageMetadata({ route: "careTakerRights", lang, title: post.title, description: post.lead, image: post.image, type: "article", published: post.date });
}

export default async function CareTakerRightsPage({ params }) {
  const { lang } = await params;
  return <RightsPost route="careTakerRights" lang={lang} />;
}
