import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("cookies", "en", "Cookie policy");

export default function Page() {
  return <StubPage locale="en" title="Cookie policy" />;
}
