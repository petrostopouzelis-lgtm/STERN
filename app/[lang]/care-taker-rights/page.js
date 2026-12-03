import { getRightsPost } from "@/content/rights";
import RightsPost from "@/components/RightsPost/RightsPost";

/* Figma "Discover your care rights as a care taker post"; text: content/rights.js */

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const post = getRightsPost("careTakerRights", lang);
  return { title: post.title, description: post.lead };
}

export default async function CareTakerRightsPage({ params }) {
  const { lang } = await params;
  return <RightsPost route="careTakerRights" lang={lang} />;
}
