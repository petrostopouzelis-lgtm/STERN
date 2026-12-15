import LegalPage, { legalMetadata } from "@/components/LegalPage/LegalPage";

/* Text: content/legal/, facts: config/legal.js */

export const generateMetadata = ({ params }) => legalMetadata("legalNotice", params);

export default function LegalNoticePage({ params }) {
  return <LegalPage route="legalNotice" params={params} />;
}
