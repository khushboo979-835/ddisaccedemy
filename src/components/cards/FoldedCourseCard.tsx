"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MonitorPlay, Sparkles, Star } from "lucide-react";
import { CourseCardData } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function FoldedCourseCard({ course }: { course: CourseCardData }) {
  const fillPercent = Math.min(
    100,
    Math.round((course.seatsFilled / Math.max(1, course.seatsTotal)) * 100)
  );
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (fillPercent / 100) * circumference;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow hover:elevated-shadow transition-shadow duration-300"
    >
      {/* Top-right folded corner */}
      <div className="absolute top-0 right-0 z-20">
        <div className="relative flex items-center justify-end">
          {/* Unfolded reveal CTA on hover */}
          <Link
            href={`/enroll/${course.slug}`}
            className="flex items-center gap-1 rounded-bl-2xl bg-[#0057E7] px-4 py-2 text-xs font-bold text-white shadow-md transition-all duration-300 group-hover:px-5 group-hover:bg-[#003899]"
          >
            <span className="group-hover:hidden">{course.level}</span>
            <span className="hidden items-center gap-1 group-hover:inline-flex">
              Enroll in 1 click <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 right-0 h-2 w-2 bg-[#002B75] opacity-75 transition-transform duration-300 group-hover:scale-0"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
          />
        </div>
      </div>

      {/* Shine sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#EAF2FF]/50 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />

      <div>
        <div className="mb-4 flex items-center gap-2 pr-24">
          <Badge variant={course.categorySlug.includes("ai") ? "violet" : "default"}>
            {course.category}
          </Badge>
          {course.featured && (
            <Badge variant="teal">
              <Sparkles className="h-3 w-3" /> Popular
            </Badge>
          )}
        </div>

        <Link href={`/courses/${course.slug}`} className="block">
          <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#0057E7] transition-colors line-clamp-2">
            {course.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-[#475569] line-clamp-2">
          {course.shortDesc}
        </p>

        {/* Meta pills */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-[#475569]">
          <span className="inline-flex items-center gap-1 rounded-xl bg-[#F8FAFF] px-2.5 py-1.5 border border-[#D9E5F7]">
            <Clock className="h-3.5 w-3.5 text-[#0057E7]" /> {course.duration}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-[#F8FAFF] px-2.5 py-1.5 border border-[#D9E5F7]">
            <MonitorPlay className="h-3.5 w-3.5 text-[#0284C7]" /> {course.mode}
          </span>
          <span className="inline-flex items-center gap-1 text-[#0F172A] font-semibold">
            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            {course.rating.toFixed(1)}
          </span>
        </div>

        {/* Tools preview */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="rounded-lg bg-[#EAF2FF]/80 px-2 py-0.5 text-[11px] font-medium text-[#003899]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom price + seats filled progress ring */}
      <div className="mt-6 flex items-center justify-between border-t border-[#D9E5F7] pt-4">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-stat text-xl font-bold text-[#0F172A]">
              {formatCurrency(course.discountPrice ?? course.price)}
            </span>
            {course.discountPrice && course.discountPrice < course.price && (
              <span className="text-xs text-[#94A3B8] line-through">
                {formatCurrency(course.price)}
              </span>
            )}
          </div>
          {course.emiInfo && (
            <p className="text-[11px] font-medium text-[#0284C7]">{course.emiInfo}</p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative h-10 w-10">
            <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40">
              <circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                stroke="#EAF2FF"
                strokeWidth="4"
              />
              <motion.circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                stroke="#0057E7"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: dashOffset }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
            </svg>
            <span className="font-stat absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#0F172A]">
              {fillPercent}%
            </span>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold text-[#0F172A]">Seats Filled</p>
            <p className="text-[10px] text-[#64748B]">
              {course.seatsFilled}/{course.seatsTotal} taken
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
