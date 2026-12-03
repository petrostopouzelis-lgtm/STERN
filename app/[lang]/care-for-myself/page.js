import { getCareContent } from "@/content/care";
import CareGuide from "@/components/CareGuide/CareGuide";

/* "Care for myself" (Figma "STERN Care For Myself Page - Standard PC"). Text: content/care.js */

const IMAGES = {
  intro: "/images/care-for-myself/intro.jpg",
  careLevel: "/images/care-for-myself/care-level.jpg",
  rights: "/images/care-for-myself/care-rights.jpg",
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getCareContent("myself", lang).metaTitle };
}

export default async function CareForMyselfPage({ params }) {
  const { lang } = await params;
  return (
    <CareGuide
      t={getCareContent("myself", lang)}
      lang={lang}
      id="myself"
      images={IMAGES}
      rightsRoute="careReceiverRights"
    />
  );
}
