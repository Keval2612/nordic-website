import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("cookies", "fi");

export default function Page() {
  return <LegalPage kind="cookies" locale="fi" />;
}
