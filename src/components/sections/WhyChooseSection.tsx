import { Headphones, MapPin, MessageCircle, Package } from "lucide-react";
import {
  FadeInSection,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { WHY_CHOOSE_PILLARS } from "@/data/site";
import type { ValuePillar } from "@/types/habaya";

function PillarIcon({ name }: { name: ValuePillar["iconName"] }) {
  const iconClass = "h-5 w-5 text-[#011B4C]";
  switch (name) {
    case "map-pin":
      return <MapPin className={iconClass} aria-hidden="true" />;
    case "package":
      return <Package className={iconClass} aria-hidden="true" />;
    case "headphones":
      return <Headphones className={iconClass} aria-hidden="true" />;
    case "message-circle":
      return <MessageCircle className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-white py-20 lg:py-24 border-y border-[#E5E7EB]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
            Built Around Accessibility
          </p>
          <h2 className="font-heading mt-2.5 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
            Why Choose HABAYA?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0A0A0A]">
            Simple, dependable passenger and parcel services backed by clear
            communication across our branch network.
          </p>
        </FadeInSection>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.id}>
              <div className="flex h-full flex-col border-t-2 border-[#011B4C] pt-5">
                <PillarIcon name={pillar.iconName} />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#0A0A0A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
