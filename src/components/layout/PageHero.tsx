import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { FadeInSection } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  breadcrumbPath?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  breadcrumbPath,
}: PageHeroProps) {
  const breadcrumbSchema = breadcrumbPath
    ? buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: breadcrumbLabel, path: breadcrumbPath },
      ])
    : null;

  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      {breadcrumbSchema && <JsonLd data={breadcrumbSchema} />}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <FadeInSection>
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A]"
          >
            <Link href="/" className="hover:text-[#011B4C] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#0A0A0A]" aria-hidden="true" />
            <span className="font-semibold text-[#011B4C]">
              {breadcrumbLabel}
            </span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
            {eyebrow}
          </p>
          <h1 className="font-heading mt-2.5 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0A0A0A] sm:text-lg">
            {description}
          </p>
        </FadeInSection>
      </div>
    </section>
  );
}
