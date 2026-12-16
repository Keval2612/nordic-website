import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("contact", "en", "Contact");

export default function Page() {
  return <StubPage locale="en" title="Contact" />;
}
