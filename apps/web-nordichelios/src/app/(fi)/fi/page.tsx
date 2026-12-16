import { HomePage, homeMetadata } from "@/components/pages/home-page";

export const metadata = homeMetadata("fi");

export default function Page() {
  return <HomePage locale="fi" />;
}
