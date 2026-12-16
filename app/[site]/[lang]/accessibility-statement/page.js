import LegalPage, { legalMetadata } from "@/components/LegalPage/LegalPage";

/* Text: content/legal/, facts: config/legal.js */

export const generateMetadata = ({ params }) => legalMetadata("accessibility", params);

export default function AccessibilityPage({ params }) {
  return <LegalPage route="accessibility" params={params} />;
}
