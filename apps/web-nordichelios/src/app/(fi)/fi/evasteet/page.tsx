import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("cookies", "fi", "Cookie policy");

export default function Page() {
  return <StubPage locale="fi" title="Cookie policy" titleLang="en" />;
}
