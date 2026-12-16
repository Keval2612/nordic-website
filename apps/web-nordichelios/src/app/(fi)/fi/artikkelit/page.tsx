import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("insights", "fi", "Artikkelit");

export default function Page() {
  return <StubPage locale="fi" title="Artikkelit" />;
}
