import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("terms", "en", "Terms of use");

export default function Page() {
  return <StubPage locale="en" title="Terms of use" />;
}
