import { AboutSection } from "@/components/home/about-section";
import { BookingSection } from "@/components/home/booking-section";
import { FacilitiesPreviewSection } from "@/components/home/facilities-preview-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { Loader } from "@/components/home/loader";


/*
 * Homepage. Each section lives in components/home/ and reads its content
 * from lib/home.ts. Add new sections below in page order.
 */
export default function HomePage() {
  return (
    <>
      <Loader />
      <main className="flex-1">
        <HeroSection />
        <BookingSection />
        <AboutSection />
        <FacilitiesPreviewSection />
        <FinalCtaSection />
      </main>
    </>
  );
}
