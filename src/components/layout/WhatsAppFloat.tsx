"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <>
      {/* Desktop Floating WhatsApp */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with DDIS Academy"
        className="fixed bottom-20 lg:bottom-6 right-5 z-40 flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-xs font-bold text-white shadow-lg hover:bg-[#15803D] transition-transform hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Counsellor</span>
      </a>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden border-t border-[#F1E4D6] bg-white/95 backdrop-blur-md p-2.5 gap-2 shadow-lg">
        <a
          href={siteConfig.phoneHref}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F1E4D6] bg-[#FFFBF7] py-2.5 text-xs font-bold text-[#0F172A]"
        >
          <Phone className="h-3.5 w-3.5 text-[#F97316]" /> Call Now
        </a>
        <Link
          href="/book-demo"
          className="flex flex-[1.4] items-center justify-center rounded-xl bg-[#F97316] py-2.5 text-xs font-bold text-white shadow-sm"
        >
          Book Free Demo Class
        </Link>
      </div>
    </>
  );
}
