import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { FadeInSection } from "@/components/motion/MotionPrimitives";
import { BRANCH_LOCATIONS } from "@/data/site";

export function HeroSection() {
  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <FadeInSection className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
              Shuttle &amp; Logistics
            </p>

            <h1 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[50px]">
              Moving People.{" "}
              <span className="text-[#011B4C]">Connecting Businesses.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
              Your trusted partner for shuttle transportation and parcel delivery
              services. Connecting Meru, Garissa and surrounding communities.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#02296E]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors duration-200 hover:border-[#011B4C] hover:text-[#011B4C]"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>

            <div className="pt-5 border-t border-[#E5E7EB]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] mb-3">
                Branch Network
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#0A0A0A]">
                {BRANCH_LOCATIONS.map((branch) => (
                  <Link
                    key={branch.id}
                    href="/locations"
                    className="inline-flex items-center gap-1.5 hover:text-[#011B4C] transition-colors"
                  >
                    <MapPin
                      className="h-4 w-4 text-[#011B4C] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{branch.previewLabel}</span>
                  </Link>
                ))}
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1} direction="right" className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-shuttle.jpg"
                  alt="Modern white passenger shuttle vehicle driving along a paved Kenyan road"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
