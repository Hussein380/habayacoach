"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageSquare, Phone, X } from "lucide-react";
import { HabayaLogo } from "@/components/brand/HabayaLogo";
import { COMPANY, NAV_ITEMS } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/contact";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;
  const closeMobile = () => setOpenForPath(null);
  const toggleMobile = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b border-[#E5E7EB] transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_12px_rgba(1,27,76,0.06)]" : ""
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <HabayaLogo variant="dark" />

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#011B4C] font-semibold"
                    : "text-[#0A0A0A] hover:text-[#011B4C]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-3.5 bottom-0 h-0.5 bg-[#011B4C]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0A0A] hover:text-[#011B4C] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#011B4C]" aria-hidden="true" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-[#011B4C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#02296E]"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={toggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-[#0A0A0A] hover:text-[#011B4C] transition-colors"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E5E7EB] bg-white"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 space-y-1 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "text-[#011B4C] font-semibold border-l-2 border-[#011B4C]"
                        : "text-[#0A0A0A] hover:text-[#011B4C]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-4 mt-3 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#011B4C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#011B4C]" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl("Hello HABAYA, I have an enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#011B4C] bg-white px-4 py-2.5 text-sm font-semibold text-[#011B4C] hover:bg-[#011B4C] hover:text-white transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  onClick={closeMobile}
                  className="inline-flex items-center justify-center rounded-md bg-[#011B4C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#02296E] transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
