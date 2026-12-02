import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";
import { Award, Briefcase, Building2, Star, Users } from "lucide-react";

export function StatsBento() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="sm:col-span-2 rounded-[28px] border border-[#F1E4D6] bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-6 text-white soft-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F97316]">
                  Patna&apos;s #1 Practical LMS
                </span>
                <Users className="h-5 w-5 text-[#F97316]" />
              </div>
              <div className="mt-6">
                <p className="font-stat text-4xl font-extrabold">
                  <CountUp end={2850} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Learners trained across Bihar in AI, SEO &amp; Performance Marketing
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF3E8] text-[#F97316]">
                <Briefcase className="h-5 w-5" />
              </div>
              <p className="font-stat mt-5 text-3xl font-extrabold text-[#0F172A]">
                <CountUp end={450} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-semibold text-[#475569]">Verified Placements</p>
            </div>

            <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#14B8A6]/15 text-[#14B8A6]">
                <Building2 className="h-5 w-5" />
              </div>
              <p className="font-stat mt-5 text-3xl font-extrabold text-[#0F172A]">
                <CountUp end={120} suffix="+" />
              </p>
              <p className="mt-1 text-xs font-semibold text-[#475569]">Hiring Partners</p>
            </div>

            <div className="rounded-[28px] border border-[#F1E4D6] bg-[#FFF3E8] p-6 soft-shadow">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#F59E0B]">
                  <Star className="h-5 w-5 fill-[#F59E0B]" />
                </div>
                <Award className="h-5 w-5 text-[#C2410C]" />
              </div>
              <p className="font-stat mt-5 text-3xl font-extrabold text-[#0F172A]">
                <CountUp end={4.9} decimals={1} suffix="/5" />
              </p>
              <p className="mt-1 text-xs font-semibold text-[#C2410C]">
                Google Rating • ₹5.2 LPA Avg
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
