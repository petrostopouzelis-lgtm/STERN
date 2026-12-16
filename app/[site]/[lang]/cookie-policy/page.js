import LegalPage, { legalMetadata } from "@/components/LegalPage/LegalPage";

/* Text: content/legal/, facts: config/legal.js */

export const generateMetadata = ({ params }) => legalMetadata("cookies", params);

export default function CookiesPage({ params }) {
  return <LegalPage route="cookies" params={params} />;
}
