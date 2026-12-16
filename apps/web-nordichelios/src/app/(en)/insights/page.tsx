import { InsightsListing, insightsMetadata } from "@/components/pages/insights-pages";

export const metadata = insightsMetadata("en");

export default function Page() {
  return <InsightsListing locale="en" />;
}
