import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("privacy", "en");

export default function Page() {
  return <LegalPage kind="privacy" locale="en" />;
}
