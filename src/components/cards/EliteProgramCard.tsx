"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ProgramData } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function EliteProgramCard({ program }: { program: ProgramData }) {
  const isRecommended = Boolean(program.recommended);

  return (
    <div className="relative overflow-hidden rounded-[32px] p-[2.5px] soft-shadow">
      {/* Animated rotating conic-gradient border */}
      {isRecommended ? (
        <div
          aria-hidden="true"
          className="animate-conic-spin pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,#F97316,#7C3AED,#14B8A6,#F97316)]"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-[#F1E4D6]" />
      )}

      <div className="relative flex h-full flex-col justify-between rounded-[30px] bg-white p-7 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isRecommended ? "primary" : "violet"}>
              {isRecommended && <Sparkles className="h-3 w-3" />}
              {program.badge}
            </Badge>
            <span className="text-xs font-semibold text-[#64748B]">
              {program.duration} • {program.mode}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-extrabold text-[#0F172A]">{program.name}</h3>
          <p className="mt-2 text-sm text-[#475569]">{program.tagline}</p>

          <div className="mt-6 flex items-baseline gap-3 rounded-2xl bg-[#FFFBF7] border border-[#F1E4D6] p-4">
            <div>
              <span className="font-stat text-3xl font-extrabold text-[#0F172A]">
                {formatCurrency(program.discountPrice)}
              </span>
              <span className="ml-2 text-sm text-[#94A3B8] line-through">
                {formatCurrency(program.price)}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-[#14B8A6]">
                No-cost EMI from {formatCurrency(program.emiMonthly)}/month
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {program.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href={`/programs/${program.slug}`}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-all ${
              isRecommended
                ? "bg-[#F97316] text-white shadow-[0_10px_25px_-8px_rgba(249,115,22,0.55)] hover:bg-[#C2410C]"
                : "bg-[#0F172A] text-white hover:bg-[#1E293B]"
            }`}
          >
            Explore {program.name} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/book-demo?program=${program.slug}`}
            className="inline-flex items-center justify-center rounded-2xl border border-[#F1E4D6] bg-[#FFFBF7] px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-[#FFF3E8] transition-colors"
          >
            Free Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
