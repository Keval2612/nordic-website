import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("privacy", "fi", "Privacy policy");

export default function Page() {
  return <StubPage locale="fi" title="Privacy policy" titleLang="en" />;
}
