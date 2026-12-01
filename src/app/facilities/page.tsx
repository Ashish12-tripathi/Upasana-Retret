import type { Metadata } from "next";

import { CommonHero } from "@/components/common/common-hero";
import { AccommodationSection } from "@/components/facilities/accommodation-section";
import { DiningSection } from "@/components/facilities/dining-section";
import { FacilityFeaturesSection } from "@/components/facilities/facility-features-section";
import { PoolSection } from "@/components/facilities/pool-section";
import Spacer from "@/components/layout/spacer";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { FACILITIES_PATH, facilitiesHeroContent, facilitiesSeo } from "@/lib/facilities";

/*
 * Facilities — same path as the existing site's menu link, so the URL carries over.
 * The banner is the shared page hero (CommonHero, same design and motion) with its own text and photo.
 */

const { image } = facilitiesHeroContent;

export const metadata: Metadata = {
  title: facilitiesSeo.title,
  description: facilitiesSeo.description,
  keywords: [...facilitiesSeo.keywords],
  alternates: { canonical: FACILITIES_PATH },
  openGraph: {
    type: "website",
    url: FACILITIES_PATH,
    siteName: siteConfig.name,
    title: facilitiesSeo.title,
    description: facilitiesSeo.description,
    locale: "en_IN",
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: facilitiesSeo.title,
    description: facilitiesSeo.description,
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
        "@id": `${abs(FACILITIES_PATH)}#webpage`,
        url: abs(FACILITIES_PATH),
        name: facilitiesSeo.title,
        description: facilitiesSeo.description,
        primaryImageOfPage: abs(image.src),
        about: { "@id": `${abs("/")}#resort` },
        breadcrumb: { "@id": `${abs(FACILITIES_PATH)}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(FACILITIES_PATH)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Facilities", item: abs(FACILITIES_PATH) },
        ],
      },
    ],
  };
}

export default function FacilitiesPage() {
  return (
    <main className="flex-1">
      <JsonLd data={structuredData()} />
      <CommonHero
        title={facilitiesHeroContent.title}
        image={facilitiesHeroContent.image}
        imageNo={{ page: "facilities", n: 1 }}
      />

      <Spacer />
      <AccommodationSection />
      <Spacer />
      <DiningSection />
      <Spacer />
      <FacilityFeaturesSection />
      <Spacer />
      <PoolSection />
      <Spacer />
      {/* Further sections are added here one at a time. */}
    </main>
  );
}
