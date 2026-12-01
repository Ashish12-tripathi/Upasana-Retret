import type { Metadata } from "next";

import { CommonHero } from "@/components/common/common-hero";
import { ContactSection } from "@/components/contact/contact-section";
import { MapSection } from "@/components/contact/map-section";
import Spacer from "@/components/layout/spacer";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteUrl, siteConfig } from "@/config/site";
import {
  CONTACT_PATH,
  contactHeroContent,
  contactMapContent,
  contactSectionContent,
  contactSeo,
} from "@/lib/contact-page";
import { footerContent } from "@/lib/footer";

/*
 * Contact — same path as the existing site (/contact/), so the indexed URL and its
 * ranking carry over. Next.js redirects the trailing-slash version here.
 */

const { image } = contactHeroContent;

export const metadata: Metadata = {
  title: contactSeo.title,
  description: contactSeo.description,
  keywords: [...contactSeo.keywords],
  alternates: { canonical: CONTACT_PATH },
  openGraph: {
    type: "website",
    url: CONTACT_PATH,
    siteName: siteConfig.name,
    title: contactSeo.title,
    description: contactSeo.description,
    locale: "en_IN",
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: contactSeo.title,
    description: contactSeo.description,
    images: [image.src],
  },
};

function structuredData() {
  const siteUrl = getSiteUrl();
  const abs = (path: string) => (siteUrl ? new URL(path, siteUrl).toString() : path);
  const linksOf = (icon: "phone" | "mail") =>
    contactSectionContent.details
      .filter((group) => group.icon === icon)
      .flatMap((group) => group.items.map((item) => item.display));
  const { lat, lng } = contactMapContent.coordinates;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${abs(CONTACT_PATH)}#webpage`,
        url: abs(CONTACT_PATH),
        name: contactSeo.title,
        description: contactSeo.description,
        primaryImageOfPage: abs(image.src),
        about: { "@id": `${abs("/")}#resort` },
        breadcrumb: { "@id": `${abs(CONTACT_PATH)}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${abs(CONTACT_PATH)}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: contactHeroContent.title, item: abs(CONTACT_PATH) },
        ],
      },
      {
        "@type": "Resort",
        "@id": `${abs("/")}#resort`,
        name: siteConfig.name,
        legalName: footerContent.legalName,
        url: abs("/"),
        telephone: linksOf("phone"),
        email: linksOf("mail"),
        address: {
          "@type": "PostalAddress",
          streetAddress: "Samse",
          addressLocality: "Kalasa",
          addressRegion: "Karnataka",
          postalCode: "577124",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng },
        hasMap: contactMapContent.coordinates.placeUrl,
      },
    ],
  };
}

export default function ContactPage() {
  return (
    <main className="flex-1">
      <JsonLd data={structuredData()} />
      <CommonHero title={contactHeroContent.title} image={contactHeroContent.image} imageNo={{ page: "contact", n: 1 }} />

      <Spacer />
      <ContactSection />
      <Spacer />
      <MapSection />
      <Spacer />
    </main>
  );
}
