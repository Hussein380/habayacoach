import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import { FadeInSection } from "@/components/motion/MotionPrimitives";
import { COMPANY, SECONDARY_CONTACT } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

export function FinalCtaSection() {
  return (
    <section className="bg-[#011B4C] py-16 text-white sm:py-20 border-b border-white/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInSection className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Need a ride or want to send a parcel?
            </h2>
            <p className="text-base text-white/85 sm:text-lg">
              Contact HABAYA today. Reach our team directly by phone or send an
              enquiry on WhatsApp.
            </p>
            <p className="pt-1 text-lg font-semibold text-white">
              Phone: {COMPANY.phoneDisplay} | {SECONDARY_CONTACT.name}:{" "}
              <a
                href={SECONDARY_CONTACT.phoneHref}
                className="underline hover:text-white/90"
              >
                {SECONDARY_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[#011B4C] transition-colors duration-200 hover:bg-white/90"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {COMPANY.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl("Hello HABAYA, I would like to enquire about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Form
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
