import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export const metadata = contactMetadata("en");

export default function Page() {
  return <ContactPage locale="en" />;
}
