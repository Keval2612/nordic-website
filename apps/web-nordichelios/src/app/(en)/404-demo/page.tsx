import { ErrorPage, errorMetadata } from "@/components/pages/error-page";

/*
 * 404 template (PRD 5.1, 5.3; /404-demo/ is Proposed, prototype only).
 * src/proxy.ts rewrites every unknown English path here with a 404 status,
 * so the template is static HTML inside the page frame. Opened directly,
 * it returns 200.
 */
export const metadata = errorMetadata("404", "en");

export default function Page() {
  return <ErrorPage kind="404" locale="en" />;
}
