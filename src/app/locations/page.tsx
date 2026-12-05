import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import {
  FadeInSection,
  PageTransition,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { BranchCard } from "@/components/sections/BranchCard";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { BRANCH_LOCATIONS, COMPANY } from "@/data/site";

export const metadata: Metadata = {
  title: "Branch Locations",
  description:
    "Visit HABAYA branches at Garissa Town (Uchumi Rd) and Meru branches in Laare (Opp Equity) and Maua Town. Call or WhatsApp 0720203435.",
  keywords: [
    "HABAYA locations",
    "Habaya Garissa branch Uchumi Rd",
    "Habaya Laare Opp Equity",
    "Habaya Maua Town",
    "Meru to Garissa shuttle stage",
  ],
  alternates: {
    canonical: "/locations",
  },
  openGraph: {
    title: "Branch Locations | HABAYA Shuttle & Logistics",
    description:
      "Garissa Town (Uchumi Rd), Laare (Opp Equity) and Maua Town branch contacts and WhatsApp links.",
    url: "/locations",
  },
};

export default function LocationsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Branch Directory"
        title="Our Locations"
        description="Connect with any of our branches for shuttle travel enquiries or parcel drop off and collection."
        breadcrumbLabel="Locations"
        breadcrumbPath="/locations"
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {BRANCH_LOCATIONS.map((branch) => (
              <StaggerItem key={branch.id}>
                <BranchCard branch={branch} />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <FadeInSection
            delay={0.15}
            className="mt-12 rounded-lg border border-[#E5E7EB] bg-white p-7 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="font-heading text-lg font-bold text-[#0A0A0A]">
                Need directions or branch assistance?
              </h2>
              <p className="mt-1 text-sm text-[#0A0A0A]">
                Call our customer desk on {COMPANY.phoneDisplay} or send us a
                message before visiting a branch.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#011B4C] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#011B4C]" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#011B4C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#02296E] transition-colors"
              >
                <span>Open Contact Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
