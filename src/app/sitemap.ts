import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/config/site";

/**
 * Lists only routes that exist in this app. Sitemap entries must be absolute,
 * so this stays empty until NEXT_PUBLIC_SITE_URL is configured.
 * Add routes here as pages are built, matching the existing site's URLs.
 */
const ROUTES = ["/", "/about-upasana", "/facilities", "/nature-trails", "/contact", "/ayurvedic-spa",] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  return ROUTES.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
