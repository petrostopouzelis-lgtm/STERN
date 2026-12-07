import { brandText } from "@/config/brands";
import { getBrand } from "@/lib/brand";
import { getCareContent } from "@/content/care";
import { pageMetadata } from "@/lib/seo";
import CareGuide from "@/components/CareGuide/CareGuide";

/* "Care for a loved one" (Figma "STERN Care For A Loved One Page - Standard PC"). Text: content/care.js */

const IMAGES = {
  intro: "/images/care/loved-one-intro.jpg",
  careLevel: "/images/care/care-level.jpg",
  rights: "/images/care/care-rights.jpg",
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = brandText(getCareContent("lovedOne", lang), await getBrand());
  return pageMetadata({ route: "careForLovedOne", lang, title: t.metaTitle, description: t.intro.text, image: "/images/care/loved-one-intro.jpg" });
}

export default async function CareForLovedOnePage({ params }) {
  const { lang } = await params;
  return (
    <CareGuide
      t={brandText(getCareContent("lovedOne", lang), await getBrand())}
      lang={lang}
      id="loved-one"
      images={IMAGES}
      rightsRoute="careTakerRights"
    />
  );
}
