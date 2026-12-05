import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import {
  FadeInSection,
  PageTransition,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ABOUT_CONTENT, BRANCH_LOCATIONS, VEHICLE_SHOWCASE } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HABAYA Shuttle & Logistics (Habaya Coach), providing passenger shuttle travel and parcel services between Meru and Garissa Town via Garissa Town (Uchumi Rd), Laare and Maua.",
  keywords: [
    "About HABAYA",
    "Habaya Coach Kenya",
    "Meru Garissa shuttle company",
    "Garissa Uchumi Rd shuttle",
    "Maua Laare logistics",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About HABAYA | Shuttle & Logistics",
    description:
      "Passenger shuttle transportation and parcel services connecting Meru, Laare, Maua and Garissa Town.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Company Profile"
        title={ABOUT_CONTENT.heading}
        description="A shuttle and logistics business focused on connecting communities through passenger travel and parcel services."
        breadcrumbLabel="About Us"
        breadcrumbPath="/about"
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <FadeInSection className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
                Who We Are
              </p>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                Connecting Customers Across Our Service Locations
              </h2>
              <p className="text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
                {ABOUT_CONTENT.intro}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md bg-[#011B4C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
                >
                  <span>Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#011B4C] hover:text-[#011B4C]"
                >
                  <span>View Locations</span>
                </Link>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1} direction="right" className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/habaya-shuttle-matatu.jpg"
                    alt="HABAYA branded Kenyan passenger shuttle matatu"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 border-y border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <StaggerItem>
              <article className="h-full rounded-lg border border-[#E5E7EB] border-t-2 border-t-[#011B4C] bg-white p-8 sm:p-10">
                <Compass className="h-6 w-6 text-[#011B4C]" aria-hidden="true" />
                <h2 className="font-heading mt-5 text-2xl font-bold text-[#0A0A0A]">
                  {ABOUT_CONTENT.missionTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
                  {ABOUT_CONTENT.mission}
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full rounded-lg border border-[#E5E7EB] border-t-2 border-t-[#011B4C] bg-white p-8 sm:p-10">
                <Eye className="h-6 w-6 text-[#011B4C]" aria-hidden="true" />
                <h2 className="font-heading mt-5 text-2xl font-bold text-[#0A0A0A]">
                  {ABOUT_CONTENT.visionTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
                  {ABOUT_CONTENT.vision}
                </p>
              </article>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
              Service Vehicles
            </p>
            <h2 className="font-heading mt-2.5 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Shuttle &amp; Logistics Vehicles
            </h2>
            <p className="mt-3 text-base text-[#0A0A0A]">
              Branded vehicles serving passenger travel and parcel transport across our locations.
            </p>
          </FadeInSection>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VEHICLE_SHOWCASE.map((vehicle) => (
              <StaggerItem key={vehicle.id}>
                <article className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                  <div className="relative aspect-[4/3] w-full border-b border-[#E5E7EB] bg-white">
                    <Image
                      src={vehicle.imageSrc}
                      alt={vehicle.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={vehicle.cover ? "object-cover" : "object-contain p-3"}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-[#0A0A0A]">
                      {vehicle.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#0A0A0A]">{vehicle.role}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInSection className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
              Service Presence
            </p>
            <h2 className="font-heading mt-2.5 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Where We Operate
            </h2>
            <p className="mt-3 text-base text-[#0A0A0A]">
              Our branch locations serve passengers and parcel customers in town
              centres.
            </p>
          </FadeInSection>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BRANCH_LOCATIONS.map((branch) => (
              <StaggerItem key={branch.id}>
                <div className="flex items-start gap-3.5 rounded-lg border border-[#E5E7EB] bg-white p-6">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-[#011B4C] mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#011B4C]">
                      {branch.group}
                    </p>
                    <h3 className="font-heading mt-1 text-lg font-bold text-[#0A0A0A]">
                      {branch.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#0A0A0A]">
                      Location: {branch.address}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#011B4C]">
                      Contact: {branch.phoneDisplay}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
