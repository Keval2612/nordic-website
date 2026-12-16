import { ReferencesPage, referencesMetadata } from "@/components/pages/references-page";

export const metadata = referencesMetadata("en");

export default function Page() {
  return <ReferencesPage locale="en" />;
}
