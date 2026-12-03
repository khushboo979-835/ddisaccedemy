"use client";

import { HeroSection } from "@/components/sections/HeroSection";
import { useState } from "react";
import { X } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";

export function HomeHeroClient() {
  const [brochureOpen, setBrochureOpen] = useState(false);

  return (
    <>
      <HeroSection onOpenBrochure={() => setBrochureOpen(true)} />
      {brochureOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setBrochureOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-7 elevated-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0057E7]">
                  Instant PDF Syllabus
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0F172A]">
                  Download DDIS Patna Brochure
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBrochureOpen(false)}
                className="rounded-xl p-2 hover:bg-[#EAF2FF] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <LeadForm
              source="HERO_BROCHURE"
              ctaLabel="Send Brochure & Call Me"
            />
          </div>
        </div>
      )}
    </>
  );
}
