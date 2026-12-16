import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("privacy", "fi");

export default function Page() {
  return <LegalPage kind="privacy" locale="fi" />;
}
