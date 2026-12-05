import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import {
  FadeInSection,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { BRANCH_LOCATIONS } from "@/data/site";

export function LocationsPreview() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
              Our Branches
            </p>
            <h2 className="font-heading mt-2.5 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
              Branch Locations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0A0A0A]">
              Visit or contact any of our branch offices for shuttle and parcel
              enquiries.
            </p>
          </div>

          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#011B4C] hover:underline transition-colors shrink-0"
          >
            <span>View Full Directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </FadeInSection>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRANCH_LOCATIONS.map((branch) => (
            <StaggerItem key={branch.id}>
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-[#011B4C]">
                <div>
                  <div className="flex items-center gap-2 text-[#011B4C]">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      {branch.group}
                    </span>
                  </div>
                  <h3 className="font-heading mt-4 text-xl font-bold text-[#0A0A0A]">
                    {branch.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#0A0A0A]">
                    Location: {branch.address}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#0A0A0A]">
                    <Phone
                      className="h-4 w-4 text-[#011B4C] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={branch.phoneHref}
                      className="hover:text-[#011B4C] transition-colors"
                    >
                      {branch.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                  <Link
                    href={`/contact?branch=${encodeURIComponent(branch.previewLabel)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#011B4C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
                  >
                    <span>Contact Branch</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
