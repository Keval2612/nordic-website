import { ErrorPage, errorMetadata } from "@/components/pages/error-page";

/* 410 template preview (PRD 5.1, Proposed, prototype only). Returns 200. */
export const metadata = errorMetadata("410", "fi");

export default function Page() {
  return <ErrorPage kind="410" locale="fi" />;
}
