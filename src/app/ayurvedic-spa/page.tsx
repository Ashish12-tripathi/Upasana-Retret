import type { Metadata } from "next";

import { SpaCenterSection } from "@/components/ayurvedic-spa/spa-center-section";
import { SpaQuoteSection } from "@/components/ayurvedic-spa/spa-quote-section";
import { TreatmentWheel } from "@/components/ayurvedic-spa/treatment-wheel";
import { CommonHero } from "@/components/common/common-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import {
  AYURVEDIC_SPA_PATH,
  ayurvedicSpaHeroContent,
  ayurvedicSpaSeo,
} from "@/lib/ayurvedic-spa";

/*
 * Ayurvedic Spa — same path as the existing site (/ayurvedic-spa/), so the indexed
 * URL and its ranking carry over. Next.js redirects the trailing-slash version here.
 * Header and footer come from the root layout.
 */

const { image } = ayurvedicSpaHeroContent;

export const metadata: Metadata = {
  title: ayurvedicSpaSeo.title,
  description: ayurvedicSpaSeo.description,
  keywords: [...ayurvedicSpaSeo.keywords],
  alternates: { canonical: AYURVEDIC_SPA_PATH },
  openGraph: {
    type: "website",
    url: AYURVEDIC_SPA_PATH,
    siteName: siteConfig.name,
    title: ayurvedicSpaSeo.title,
    description: ayurvedicSpaSeo.description,
    locale: "en_IN",
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: ayurvedicSpaSeo.title,
    description: ayurvedicSpaSeo.description,
    images: [image.src],
  },
};

function structuredData() {
  const siteUrl = getSiteUrl();
  const abs = (path: string) => (siteUrl ? new URL(path, siteUrl).toString() : path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${abs(AYURVEDIC_SPA_PATH)}#webpage`,
        url: abs(AYURVEDIC_SPA_PATH),
        name: ayurvedicSpaSeo.title,
        description: ayurvedicSpaSeo.description,
        primaryImageOfPage: abs(image.src),
        about: { "@id": `${abs(AYURVEDIC_SPA_PATH)}#spa` },
        breadcrumb: { "@id": `${abs(AYURVEDIC_SPA_PATH)}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(AYURVEDIC_SPA_PATH)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: ayurvedicSpaHeroContent.title,
            item: abs(AYURVEDIC_SPA_PATH),
          },
        ],
      },
      {
        "@type": "DaySpa",
        "@id": `${abs(AYURVEDIC_SPA_PATH)}#spa`,
        name: `${ayurvedicSpaHeroContent.title} at ${siteConfig.name}`,
        url: abs(AYURVEDIC_SPA_PATH),
        image: abs(image.src),
        description: ayurvedicSpaSeo.description,
        containedInPlace: { "@id": `${abs("/")}#resort` },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Samse",
          addressLocality: "Kalasa",
          addressRegion: "Karnataka",
          postalCode: "577124",
          addressCountry: "IN",
        },
      },
    ],
  };
}

export default function AyurvedicSpaPage() {
  return (
    <main className="flex-1">
      <JsonLd data={structuredData()} />
      <CommonHero
        title={ayurvedicSpaHeroContent.title}
        image={ayurvedicSpaHeroContent.image}
        imageClassName={ayurvedicSpaHeroContent.imageClassName}
        imageNo={{ page: "spa", n: 1 }}

      />
      <SpaCenterSection />
      <TreatmentWheel />
      <SpaQuoteSection />
      {/* Further sections are added here one at a time. */}
    </main>
  );
}
