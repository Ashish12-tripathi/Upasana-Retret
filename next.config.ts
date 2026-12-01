import type { NextConfig } from "next";

/*
 * URL-shaping options (trailingSlash, redirects, rewrites, basePath) are deliberately
 * left at their defaults. They will be set to match the existing site's URL structure
 * after it has been reviewed, so that indexed URLs are preserved.
 */
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Allowed next/image `quality` values. 75 is the default; 90 is for photo cards
  // where crispness matters more than a few extra kilobytes.
  images: { qualities: [75,85, 90] },
  reactStrictMode: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
