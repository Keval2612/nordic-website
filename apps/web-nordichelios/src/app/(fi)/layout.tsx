import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument, noindexMetadata } from "@/components/root-document";
import "../globals.css";

export const metadata: Metadata = {
  ...noindexMetadata,
  title: "Nordic Helios (prototyyppi)",
};

export default function FinnishRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="fi">{children}</RootDocument>;
}
