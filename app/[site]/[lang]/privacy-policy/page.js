import LegalPage, { legalMetadata } from "@/components/LegalPage/LegalPage";

/* Text: content/legal/, facts: config/legal.js */

export const generateMetadata = ({ params }) => legalMetadata("privacy", params);

export default function PrivacyPage({ params }) {
  return <LegalPage route="privacy" params={params} />;
}
