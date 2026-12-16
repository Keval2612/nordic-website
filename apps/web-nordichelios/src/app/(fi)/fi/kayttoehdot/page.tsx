import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("terms", "fi", "Terms of use");

export default function Page() {
  return <StubPage locale="fi" title="Terms of use" titleLang="en" />;
}
