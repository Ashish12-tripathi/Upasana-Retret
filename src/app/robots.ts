import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/config/site";

/**
 * Permissive baseline: allows all crawlers and adds no disallow rules.
 * Align with the existing site's robots.txt before going live.
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteUrl && { sitemap: new URL("/sitemap.xml", siteUrl).toString() }),
  };
}
