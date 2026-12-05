import Link from "next/link";
import { MapPin, MessageSquare, Phone } from "lucide-react";
import { HabayaLogo } from "@/components/brand/HabayaLogo";
import { BRANCH_LOCATIONS, COMPANY, NAV_ITEMS, SECONDARY_CONTACT } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#011B4C] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <HabayaLogo variant="light" />
            <p className="text-sm leading-relaxed text-white/85 max-w-sm">
              {COMPANY.shortDescription}
            </p>
            <div className="pt-2 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 px-3.5 py-2 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl("Hello HABAYA, I would like to make an enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-3.5 py-2 text-sm font-semibold text-[#011B4C] hover:bg-white/90 transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="text-xs text-white/85">
                {SECONDARY_CONTACT.name}:{" "}
                <a
                  href={SECONDARY_CONTACT.phoneHref}
                  className="font-semibold text-white hover:underline"
                >
                  {SECONDARY_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Our Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/services#shuttle-services"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  Shuttle Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services#parcel-logistics"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  Parcel &amp; Logistics
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Branch Locations
            </h2>
            <ul className="mt-4 space-y-3">
              {BRANCH_LOCATIONS.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2.5 text-sm">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-white mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <Link
                      href="/locations"
                      className="font-medium text-white hover:underline transition-colors"
                    >
                      {branch.name}
                    </Link>
                    <p className="text-xs text-white/75">
                      {branch.group}, {branch.address}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>&copy; {currentYear} HABAYA Shuttle &amp; Logistics. All rights reserved.</p>
          <p>Connecting Meru, Garissa, Laare &amp; Maua.</p>
        </div>
      </div>
    </footer>
  );
}
