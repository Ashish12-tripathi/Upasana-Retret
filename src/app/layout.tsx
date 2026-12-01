import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { SmoothScroll } from "@/components/common/smooth-scroll";
import { MotionProvider } from "@/components/motion/motion-provider";
import { getSiteUrl, siteConfig } from "@/config/site";

import { fontVariables } from "./fonts";
import "./globals.css";

/*
 * Root metadata is intentionally minimal. Titles, descriptions, canonical URLs and
 * Open Graph data will be added per page after the existing site's SEO has been reviewed.
 * `metadataBase` lets relative canonical/OG URLs resolve once NEXT_PUBLIC_SITE_URL is set.
 */
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: siteConfig.name,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Browser UI colour on mobile (brand forest green).
  themeColor: "#123C32",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-dvh flex-col antialiased">
        <MotionProvider>
          <SmoothScroll />
          <Header />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
