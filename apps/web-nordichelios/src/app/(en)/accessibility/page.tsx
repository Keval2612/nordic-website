import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("accessibility", "en", "Accessibility statement");

export default function Page() {
  return <StubPage locale="en" title="Accessibility statement" />;
}
