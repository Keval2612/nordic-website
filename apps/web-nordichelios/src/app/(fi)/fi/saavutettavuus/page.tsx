import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("accessibility", "fi", "Accessibility statement");

export default function Page() {
  return <StubPage locale="fi" title="Accessibility statement" titleLang="en" />;
}
