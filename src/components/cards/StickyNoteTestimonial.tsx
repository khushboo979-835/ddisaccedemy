"use client";

import Image from "next/image";
import { PlayCircle, Quote, Star } from "lucide-react";
import { TestimonialCardData } from "@/types";
import { cn } from "@/lib/utils";

export function StickyNoteTestimonial({
  testimonial,
  index = 0,
  onPlayVideo,
}: {
  testimonial: TestimonialCardData;
  index?: number;
  onPlayVideo?: (t: TestimonialCardData) => void;
}) {
  const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
  const bgTints = [
    "bg-[#F8FAFF] border-[#BFDBFE]",
    "bg-[#EAF2FF] border-[#93C5FD]",
    "bg-[#F0F9FF] border-[#BAE6FD]",
    "bg-[#EFF6FF] border-[#C7D2FE]",
  ];

  return (
    <div className="relative pt-2">
      {/* Stacked back note layer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-3 top-1 bottom-0 rounded-[26px] border border-[#D9E5F7] bg-white/80 rotate-2"
      />

      <article
        className={cn(
          "relative rounded-[26px] border p-6 soft-shadow transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5",
          rotations[index % rotations.length],
          bgTints[index % bgTints.length]
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: testimonial.rating }).map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
            ))}
          </div>
          <Quote className="h-5 w-5 text-[#0057E7]/50" />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#0F172A] font-medium">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/5 pt-4">
          <div className="flex items-center gap-3">
            <Image
              src={testimonial.photo}
              alt={testimonial.name}
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">{testimonial.name}</h4>
              <p className="text-xs text-[#475569]">
                {testimonial.role}
                {testimonial.company ? ` • ${testimonial.company}` : ""}
              </p>
            </div>
          </div>

          {testimonial.videoUrl && onPlayVideo && (
            <button
              type="button"
              onClick={() => onPlayVideo(testimonial)}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0057E7] shadow-sm hover:bg-[#0057E7] hover:text-white transition-colors cursor-pointer"
            >
              <PlayCircle className="h-3.5 w-3.5" /> Video
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
