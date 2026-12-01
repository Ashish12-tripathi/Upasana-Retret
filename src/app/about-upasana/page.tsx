import type { Metadata } from "next";

import { ExperienceSection } from "@/components/about/experience-section";
import { MotherNatureSection } from "@/components/about/mother-nature-section";
import { SamseSection } from "@/components/about/samse-section";
import { UpasanaHouseSection } from "@/components/about/upasana-house-section";
import { WeatherSection } from "@/components/about/weather-section";
import { CommonHero } from "@/components/common/common-hero";
import Spacer from "@/components/layout/spacer";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import { ABOUT_PATH, aboutHeroContent, aboutSeo } from "@/lib/about";
import { footerContent } from "@/lib/footer";

/*
 * About Upasana — same path as the existing site (/about-upasana/), so the indexed
 * URL and its ranking carry over. Next.js redirects the trailing-slash version here.
 */

const { image } = aboutHeroContent;

export const metadata: Metadata = {
  title: aboutSeo.title,
  description: aboutSeo.description,
  keywords: [...aboutSeo.keywords],
  alternates: { canonical: ABOUT_PATH },
  openGraph: {
    type: "website",
    url: ABOUT_PATH,
    siteName: siteConfig.name,
    title: aboutSeo.title,
    description: aboutSeo.description,
    locale: "en_IN",
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutSeo.title,
    description: aboutSeo.description,
    images: [image.src],
  },
};

function structuredData() {
  const siteUrl = getSiteUrl();
  const abs = (path: string) => (siteUrl ? new URL(path, siteUrl).toString() : path);
  const phones = footerContent.contact.items.filter((item) => item.href.startsWith("tel:"));
  const email = footerContent.contact.items.find((item) => item.href.startsWith("mailto:"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${abs(ABOUT_PATH)}#webpage`,
        url: abs(ABOUT_PATH),
        name: aboutSeo.title,
        description: aboutSeo.description,
        primaryImageOfPage: abs(image.src),
        about: { "@id": `${abs("/")}#resort` },
        breadcrumb: { "@id": `${abs(ABOUT_PATH)}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(ABOUT_PATH)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "About Upasana", item: abs(ABOUT_PATH) },
        ],
      },
      {
        "@type": "Resort",
        "@id": `${abs("/")}#resort`,
        name: siteConfig.name,
        legalName: footerContent.legalName,
        url: abs("/"),
        image: abs(image.src),
        description: aboutSeo.description,
        telephone: phones.map((p) => p.value),
        email: email?.value,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Samse",
          addressLocality: "Kalasa",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        containedInPlace: { "@type": "Place", name: "Kudremukh National Park, Chikmagalur" },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Valley-view rooms", value: true },
          { "@type": "LocationFeatureSpecification", name: "Gardens and lawns", value: true },
          { "@type": "LocationFeatureSpecification", name: "Nature trails", value: true },
        ],
        sameAs: [
          "https://www.facebook.com/upasanaretreats/",
          "https://twitter.com/upasanaretreat",
          "https://www.instagram.com/upasanaretreat",
          "https://www.youtube.com/upasanaretreat",
        ],
      },
    ],
  };
}

export default function AboutUpasanaPage() {
  return (
    <main className="flex-1">
      <JsonLd data={structuredData()} />
      <CommonHero title={aboutHeroContent.title} imageNo={{ page: "about", n: 1 }} />

      <Spacer />
      <SamseSection />
      <Spacer />
      <ExperienceSection />
      <MotherNatureSection />
      <WeatherSection />
      <UpasanaHouseSection />
      <Spacer />
      {/* Further sections are added here one at a time. */}
    </main>
  );
}
