"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle, X } from "lucide-react";
import { BRANCH_LOCATIONS, COMPANY, SECONDARY_CONTACT } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="whatsapp-branch-menu"
            role="region"
            aria-label="WhatsApp branch options"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-xs overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-[0_12px_36px_rgba(1,27,76,0.16)]"
          >
            <div className="flex items-start justify-between border-b border-[#E5E7EB] bg-[#011B4C] px-4 py-3.5 text-white">
              <div>
                <h2 className="font-heading text-sm font-bold tracking-tight text-white">
                  WhatsApp Enquiry
                </h2>
                <p className="mt-0.5 text-xs text-white/85">
                  Choose a branch ({COMPANY.phoneDisplay})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp options"
                className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {BRANCH_LOCATIONS.map((branch) => (
                <a
                  key={branch.id}
                  href={buildWhatsAppUrl(branch.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#011B4C]/[0.04]"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#011B4C]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold text-[#0A0A0A] group-hover:text-[#011B4C] transition-colors truncate">
                        {branch.previewLabel}
                      </p>
                      <p className="text-xs text-[#0A0A0A] truncate">
                        {branch.group}, {branch.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#011B4C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
              <a
                href={buildWhatsAppUrl(
                  "Hello Purity Baariu (HABAYA), I would like to make an enquiry.",
                  SECONDARY_CONTACT.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#011B4C]/[0.04]"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#011B4C]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-[#0A0A0A] group-hover:text-[#011B4C] transition-colors truncate">
                      {SECONDARY_CONTACT.name}
                    </p>
                    <p className="text-xs text-[#0A0A0A] truncate">
                      HABAYA Contact, {SECONDARY_CONTACT.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#011B4C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-branch-menu"
        aria-label={open ? "Close WhatsApp options" : "Open WhatsApp options"}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#011B4C] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(1,27,76,0.28)] transition-all duration-200 hover:bg-[#02296E] active:scale-[0.98]"
      >
        {open ? (
          <X className="h-5 w-5 shrink-0" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        )}
        <span>WhatsApp</span>
      </button>
    </div>
  );
}
