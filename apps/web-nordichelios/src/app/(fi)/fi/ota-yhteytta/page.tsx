import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("contact", "fi", "Yhteystiedot");

export default function Page() {
  return <StubPage locale="fi" title="Yhteystiedot" />;
}
