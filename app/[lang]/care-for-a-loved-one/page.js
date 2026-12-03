import { getCareContent } from "@/content/care";
import CareGuide from "@/components/CareGuide/CareGuide";

/* "Care for a loved one" (Figma "STERN Care For A Loved One Page - Standard PC"). Text: content/care.js */

const IMAGES = {
  intro: "/images/care/loved-one-intro.jpg",
  careLevel: "/images/care/care-level.jpg",
  rights: "/images/care/care-rights.jpg",
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getCareContent("lovedOne", lang).metaTitle };
}

export default async function CareForLovedOnePage({ params }) {
  const { lang } = await params;
  return (
    <CareGuide
      t={getCareContent("lovedOne", lang)}
      lang={lang}
      id="loved-one"
      images={IMAGES}
      rightsRoute="careTakerRights"
    />
  );
}
