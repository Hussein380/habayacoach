import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/MotionPrimitives";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "HABAYA | Shuttle & Parcel Logistics between Meru and Garissa Town",
  description:
    "Trusted passenger shuttle transportation and parcel logistics operating between Meru and Garissa Town, with branches in Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town. Call 0720203435.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HABAYA | Moving People. Connecting Businesses.",
    description:
      "Shuttle transportation and parcel delivery connecting Meru, Maua, Laare and Garissa Town.",
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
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
