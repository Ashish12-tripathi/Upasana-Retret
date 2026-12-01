/**
 * Site-wide constants.
 *
 * The production URL comes from NEXT_PUBLIC_SITE_URL and is deliberately not
 * hard-coded. Canonical URLs, sitemap entries and Open Graph URLs resolve against it
 * once the existing site's URL structure has been reviewed and confirmed.
 */
export const siteConfig = {
  name: "Upasana Retreat",
} as const;

/** Absolute site URL without a trailing slash, or `undefined` when not configured. */
export function getSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw.replace(/\/+$/, ""));
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid absolute URL: "${raw}"`);
  }
}
