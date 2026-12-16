import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export const metadata = contactMetadata("fi");

export default function Page() {
  return <ContactPage locale="fi" />;
}
