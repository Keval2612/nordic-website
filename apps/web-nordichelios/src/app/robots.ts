import type { MetadataRoute } from "next";

// Prototype: disallow all crawling (PRD 2.4, rule 7).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
