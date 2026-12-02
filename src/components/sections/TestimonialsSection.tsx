"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { TestimonialCardData } from "@/types";
import { StickyNoteTestimonial } from "@/components/cards/StickyNoteTestimonial";
import { Reveal } from "@/components/animations/Reveal";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialCardData[];
}) {
  const [activeVideo, setActiveVideo] = useState<TestimonialCardData | null>(null);

  return (
    <section className="py-16 bg-white border-y border-[#F1E4D6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Student Voices
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Real Stories From Patna &amp; Beyond
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.slice(0, 4).map((t, idx) => (
            <StickyNoteTestimonial
              key={t.id}
              testimonial={t}
              index={idx}
              onPlayVideo={setActiveVideo}
            />
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white p-6 soft-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-[#0F172A]">{activeVideo.name}</h3>
                <p className="text-xs text-[#64748B]">
                  {activeVideo.role} • {activeVideo.course}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="rounded-xl p-2 hover:bg-[#FFF3E8] cursor-pointer"
                aria-label="Close video modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#FFFBF7] border border-[#F1E4D6] p-8 text-center">
              <p className="text-base font-medium text-[#0F172A]">
                &ldquo;{activeVideo.quote}&rdquo;
              </p>
              <p className="mt-3 text-xs text-[#F97316] font-semibold">
                Verified DDIS Academy Patna Video Story ({activeVideo.company})
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
