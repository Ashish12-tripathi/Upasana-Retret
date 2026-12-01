import type { Metadata } from "next";

import { CommonHero } from "@/components/common/common-hero";
import { RuralVisitsSection } from "@/components/nature-trails/rural-visits-section";
import { TrekkingSection } from "@/components/nature-trails/trekking-section";
import { WildlifeSection } from "@/components/nature-trails/wildlife-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { NATURE_TRAILS_PATH, natureTrailsHeroContent, natureTrailsSeo } from "@/lib/nature-trails";

/*
 * Nature Trails — same path as the existing site (/nature-trails/), so the indexed URL
 * and its ranking carry over. Next.js redirects the trailing-slash version here.
 * The banner is the shared page hero (CommonHero, same design and motion) with its own text and photo.
 */

const { title, image, imageClassName } = natureTrailsHeroContent;

export const metadata: Metadata = {
  title: natureTrailsSeo.title,
  description: natureTrailsSeo.description,
  keywords: [...natureTrailsSeo.keywords],
  alternates: { canonical: NATURE_TRAILS_PATH },
  openGraph: {
    type: "website",
    url: NATURE_TRAILS_PATH,
    siteName: siteConfig.name,
    title: natureTrailsSeo.title,
    description: natureTrailsSeo.description,
    locale: "en_IN",
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: natureTrailsSeo.title,
    description: natureTrailsSeo.description,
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
        "@id": `${abs(NATURE_TRAILS_PATH)}#webpage`,
        url: abs(NATURE_TRAILS_PATH),
        name: natureTrailsSeo.title,
        description: natureTrailsSeo.description,
        primaryImageOfPage: abs(image.src),
        about: { "@id": `${abs("/")}#resort` },
        breadcrumb: { "@id": `${abs(NATURE_TRAILS_PATH)}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(NATURE_TRAILS_PATH)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: title, item: abs(NATURE_TRAILS_PATH) },
        ],
      },
    ],
  };
}

export default function NatureTrailsPage() {
  return (
    <main className="flex-1">
      <JsonLd data={structuredData()} />
      <CommonHero title={title} image={image} imageClassName={imageClassName} imageNo={{ page: "trails", n: 1 }} />

      <WildlifeSection />
      <TrekkingSection />
      <RuralVisitsSection />
      {/* Further sections are added here one at a time. */}
    </main>
  );
}
