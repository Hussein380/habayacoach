import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  FadeInSection,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SERVICES } from "@/data/site";

export function ServicesOverview() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
            Our Core Services
          </p>
          <h2 className="font-heading mt-2.5 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            What We Do
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0A0A0A]">
            Focused passenger shuttle travel and branch parcel logistics
            designed for everyday dependability.
          </p>
        </FadeInSection>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SERVICES.map((service) => (
            <StaggerItem key={service.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#E5E7EB] bg-white transition-colors duration-300 hover:border-[#011B4C]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border-b border-[#E5E7EB]">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#0A0A0A] sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#0A0A0A]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                    <Link
                      href={`/services#${service.anchor}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#011B4C] hover:underline transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
