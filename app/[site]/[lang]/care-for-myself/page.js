import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { getCareContent } from "@/content/care";
import { pageMetadata } from "@/lib/seo";
import CareGuide from "@/components/CareGuide/CareGuide";

/* "Care for myself" (Figma "STERN Care For Myself Page - Standard PC"). Text: content/care.js */

const IMAGES = {
  intro: "/images/care/myself-intro.jpg",
  careLevel: "/images/care/care-level.jpg",
  rights: "/images/care/care-rights.jpg",
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getCareContent("myself", lang), await getBrand());
  return pageMetadata({ route: "careForMyself", lang, title: t.metaTitle, description: t.intro.text, image: "/images/care/myself-intro.jpg" });
}

export default async function CareForMyselfPage({ params }) {
  const { lang } = await params;
  return (
    <CareGuide
      t={brandText(getCareContent("myself", lang), await getBrand())}
      lang={lang}
      id="myself"
      images={IMAGES}
      rightsRoute="careReceiverRights"
    />
  );
}
