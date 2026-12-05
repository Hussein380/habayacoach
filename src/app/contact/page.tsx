import type { Metadata } from "next";
import { MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import {
  FadeInSection,
  PageTransition,
} from "@/components/motion/MotionPrimitives";
import { ContactForm } from "@/components/sections/ContactForm";
import { BRANCH_LOCATIONS, COMPANY, SECONDARY_CONTACT } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";
import type { EnquiryType } from "@/types/habaya";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact HABAYA Shuttle & Logistics on 0720203435 or Purity Baariu on 0105819846 via phone or WhatsApp, or visit our Garissa Town branch (Uchumi Rd) and Meru branches in Laare (Opp Equity) and Maua Town.",
  keywords: [
    "Contact HABAYA",
    "HABAYA phone number 0720203435",
    "Purity Baariu 0105819846",
    "HABAYA WhatsApp enquiry",
    "Garissa Meru shuttle booking enquiry",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | HABAYA Shuttle & Logistics",
    description:
      "Call 0720203435 or 0105819846, or send a WhatsApp shuttle or parcel enquiry to HABAYA.",
    url: "/contact",
  },
};

interface ContactPageProps {
  searchParams: Promise<{
    branch?: string;
    type?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialType: EnquiryType =
    params.type === "Parcel" ? "Parcel" : "Shuttle";
  const initialBranch = params.branch ?? "General";

  return (
    <PageTransition>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact HABAYA"
        description="Reach us directly by phone or WhatsApp, or send your shuttle and parcel enquiry below."
        breadcrumbLabel="Contact"
        breadcrumbPath="/contact"
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <FadeInSection className="lg:col-span-5 space-y-6">
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-7 space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#0A0A0A]">
                  Direct Contact
                </h2>

                <div className="space-y-4">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-start gap-3.5 rounded-md border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#011B4C]"
                  >
                    <Phone
                      className="h-5 w-5 shrink-0 text-[#011B4C] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                        Phone
                      </p>
                      <p className="mt-0.5 text-base font-bold text-[#0A0A0A]">
                        {COMPANY.phoneDisplay}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#011B4C]">
                        Tap to call directly
                      </p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl("Hello HABAYA, I have an enquiry.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-md border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#011B4C]"
                  >
                    <MessageSquare
                      className="h-5 w-5 shrink-0 text-[#011B4C] mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-base font-bold text-[#0A0A0A]">
                        {COMPANY.phoneDisplay}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#011B4C]">
                        Chat directly on WhatsApp
                      </p>
                    </div>
                  </a>

                  <div className="pt-2 border-t border-[#E5E7EB] space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#011B4C]">
                      {SECONDARY_CONTACT.name}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <a
                        href={SECONDARY_CONTACT.phoneHref}
                        className="flex items-start gap-3 rounded-md border border-[#E5E7EB] bg-white p-3.5 transition-colors hover:border-[#011B4C]"
                      >
                        <Phone
                          className="h-4 w-4 shrink-0 text-[#011B4C] mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-xs font-medium text-[#0A0A0A]">
                            Call
                          </p>
                          <p className="text-sm font-bold text-[#0A0A0A]">
                            {SECONDARY_CONTACT.phoneDisplay}
                          </p>
                        </div>
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          "Hello Purity Baariu (HABAYA), I have an enquiry.",
                          SECONDARY_CONTACT.whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 rounded-md border border-[#E5E7EB] bg-white p-3.5 transition-colors hover:border-[#011B4C]"
                      >
                        <MessageSquare
                          className="h-4 w-4 shrink-0 text-[#011B4C] mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-xs font-medium text-[#0A0A0A]">
                            WhatsApp
                          </p>
                          <p className="text-sm font-bold text-[#0A0A0A]">
                            {SECONDARY_CONTACT.phoneDisplay}
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-[#E5E7EB] bg-white p-7 space-y-5">
                <h2 className="font-heading text-xl font-bold text-[#0A0A0A]">
                  Branch Locations
                </h2>
                <ul className="space-y-4">
                  {BRANCH_LOCATIONS.map((branch) => (
                    <li
                      key={branch.id}
                      className="flex items-start gap-3 border-b border-[#E5E7EB] pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <MapPin
                        className="h-5 w-5 shrink-0 text-[#011B4C] mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0A0A0A]">
                          {branch.previewLabel}
                        </p>
                        <p className="text-xs text-[#0A0A0A]">
                          {branch.group}, Location: {branch.address}, Contact: {branch.phoneDisplay}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.1} className="lg:col-span-7">
              <ContactForm
                initialBranch={initialBranch}
                initialType={initialType}
              />
            </FadeInSection>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
