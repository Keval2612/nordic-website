import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("privacy", "en", "Privacy policy");

export default function Page() {
  return <StubPage locale="en" title="Privacy policy" />;
}
