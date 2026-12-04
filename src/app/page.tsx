import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "HABAYA | Shuttle & Logistics",
  description:
    "Your trusted partner for shuttle transportation and parcel delivery services connecting Meru, Garissa, Laare and Maua.",
};

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <ServicesOverview />
      <WhyChooseSection />
      <LocationsPreview />
      <FinalCtaSection />
    </PageTransition>
  );
}
