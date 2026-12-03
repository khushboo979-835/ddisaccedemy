"use client";

import { useState } from "react";
import { Download, X } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/button";

export function BrochureButton({
  courseTitle = "AI & Digital Marketing Master",
  variant = "outline",
  size = "lg",
}: {
  courseTitle?: string;
  variant?: "outline" | "soft" | "default";
  size?: "lg" | "default" | "sm";
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant={variant} size={size} onClick={() => setOpen(true)}>
        <Download className="h-4 w-4 text-[#0057E7]" /> Download Brochure
      </Button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-7 elevated-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0057E7]">
                  2026 Syllabus &amp; Fee Brochure
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0F172A]">
                  {courseTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl p-2 hover:bg-[#EAF2FF] cursor-pointer"
                aria-label="Close brochure modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <LeadForm
              source="BROCHURE_DOWNLOAD"
              defaultCourse={courseTitle}
              ctaLabel="Unlock & Download Syllabus"
            />
          </div>
        </div>
      )}
    </>
  );
}
