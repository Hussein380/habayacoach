import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { COMPANY } from "@/data/site";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#011B4C]">
          404: Page Not Found
        </p>
        <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-base text-[#0A0A0A]">
          The page you are looking for may have moved. Return to our homepage or
          contact our team directly for assistance.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#011B4C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#02296E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-white px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#011B4C] hover:text-[#011B4C]"
          >
            <Phone className="h-4 w-4 text-[#011B4C]" aria-hidden="true" />
            <span>Call {COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
