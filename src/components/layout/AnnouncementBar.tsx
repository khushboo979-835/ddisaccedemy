"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative z-50 bg-[#0F172A] px-4 py-2 text-center text-xs font-medium text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-6">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F97316]" />
        <p className="truncate">{siteConfig.announcement}</p>
        <Link
          href="/book-demo"
          className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F97316] px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-[#C2410C] transition-colors"
        >
          Book Seat <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
