import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import {
  FadeInSection,
  PageTransition,
} from "@/components/motion/MotionPrimitives";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { COMPANY, SERVICES } from "@/data/site";
import { buildServicesSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "HABAYA Shuttle Services and Parcel & Logistics between Meru and Garissa Town. Passenger matatu and Probox shuttles plus Canter parcel transport through Garissa Town (Uchumi Rd), Laare and Maua.",
  keywords: [
    "HABAYA Shuttle Services",
    "HABAYA Parcel & Logistics",
    "Meru to Garissa shuttle",
    "Garissa parcel delivery",
    "Maua to Garissa parcel",
    "Laare parcel drop off",
    "Probox shuttle Kenya",
    "Canter cargo logistics",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | HABAYA Shuttle & Logistics",
    description:
      "Passenger shuttle services and branch parcel logistics operating between Meru and Garissa Town.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <JsonLd data={buildServicesSchema()} />
      <PageHero
        eyebrow="What We Offer"
        title="Our Services"
        description="Passenger shuttle transportation and branch parcel logistics connecting Meru, Garissa, Laare and Maua."
        breadcrumbLabel="Our Services"
        breadcrumbPath="/services"
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-24">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <FadeInSection key={service.id}>
                <article
                  id={service.anchor}
                  className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    {service.id === "shuttle" ? (
                      <div className="space-y-4">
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
                        <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                          <div className="relative aspect-[4/3] w-full">
                            <Image
                              src="/images/habaya-probox.jpg"
                              alt="HABAYA branded white Toyota Probox shuttle vehicle"
                              fill
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-contain p-3"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={service.imageSrc}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-contain p-3"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
                      Service 0{index + 1}
                    </p>

                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
                      {service.detailedDescription}
                    </p>

                    <ul className="space-y-3 pt-1">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[#0A0A0A] sm:text-base"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-[#011B4C]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <Link
                        href={`/contact?type=${service.enquiryType}`}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {service.id === "parcel" ? (
                        <Link
                          href="/locations"
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#011B4C] hover:text-[#011B4C]"
                        >
                          <MapPin
                            className="h-4 w-4 text-[#011B4C]"
                            aria-hidden="true"
                          />
                          <span>Find Nearest Branch</span>
                        </Link>
                      ) : (
                        <a
                          href={COMPANY.phoneHref}
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#011B4C] hover:text-[#011B4C]"
                        >
                          <Phone
                            className="h-4 w-4 text-[#011B4C]"
                            aria-hidden="true"
                          />
                          <span>Call {COMPANY.phoneDisplay}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </FadeInSection>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </PageTransition>
  );
}
