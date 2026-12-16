import { InsightsListing, insightsMetadata } from "@/components/pages/insights-pages";

export const metadata = insightsMetadata("fi");

export default function Page() {
  return <InsightsListing locale="fi" />;
}
