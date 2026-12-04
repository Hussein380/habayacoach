import { MapPin, MessageSquare, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/contact";
import type { BranchLocation } from "@/types/habaya";

interface BranchCardProps {
  branch: BranchLocation;
}

export function BranchCard({ branch }: BranchCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-[#E5E7EB] bg-white p-7 transition-colors duration-200 hover:border-[#011B4C]">
      <div>
        <div className="flex items-center gap-2 text-[#011B4C]">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em]">
            Shuttle &amp; Parcel Branch
          </span>
        </div>

        <h2 className="font-heading mt-4 text-xl font-bold text-[#0A0A0A] sm:text-2xl">
          {branch.name}
        </h2>

        <dl className="mt-5 space-y-3 border-t border-[#E5E7EB] pt-5 text-sm">
          <div className="flex items-start justify-between gap-4">
            <dt className="font-medium text-[#0A0A0A]">Location</dt>
            <dd className="font-semibold text-[#0A0A0A] text-right">
              {branch.address}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="font-medium text-[#0A0A0A]">Phone</dt>
            <dd className="font-semibold text-[#011B4C] text-right">
              <a
                href={branch.phoneHref}
                className="hover:underline transition-colors"
              >
                {branch.phoneDisplay}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-7 pt-5 border-t border-[#E5E7EB] grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <a
          href={branch.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Branch</span>
        </a>

        <a
          href={buildWhatsAppUrl(branch.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#011B4C] bg-white px-4 py-2.5 text-sm font-semibold text-[#011B4C] transition-colors hover:bg-[#011B4C] hover:text-white"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </article>
  );
}
