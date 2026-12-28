import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { getPlacements } from "@/lib/data-service";
import { HIRING_PARTNERS } from "@/data/academy-data";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Marquee } from "@/components/animations/Marquee";
import { PlacementsGridClient } from "@/components/placements/PlacementsGridClient";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Digital Marketing Placements in Patna | DDIS Academy",
  description:
    "450+ DDIS Academy Patna learners placed at Schbang, Nykaa, PhysicsWallah, Zomato & TCS Digital. Explore placement boarding passes & hiring partners.",
  path: "/placements",
});

const PROCESS = [
  "1. Live Campaign Portfolio Audit",
  "2. AI-Ready Resume & LinkedIn Overhaul",
  "3. 3 Rounds of Agency Mock Interviews",
  "4. Direct Recruiter & Campus Drives",
  "5. Offer Negotiation & Onboarding Support",
];

export default async function PlacementsPage() {
  const placements = await getPlacements();

  return (
    <div className="bg-[#F8FAFF]">
      <section className="mesh-gradient border-b border-[#D9E5F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Placements", href: "/placements" }]} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#16A34A]">
                Digital Marketing Course with Placement in Patna
              </p>
              <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                450+ Verified Student Placements
              </h1>
              <p className="mt-3 text-base text-[#475569]">
                Every boarding-pass ticket below represents a real DDIS learner
                launching their career across Patna, Delhi NCR, Bengaluru, and Mumbai.
              </p>
            </div>
            <Link href="/hire-from-us">
              <Button size="lg">
                <Briefcase className="h-4 w-4" /> Hire From DDIS <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#D9E5F7] bg-white py-4">
        <Marquee>
          {HIRING_PARTNERS.map((b) => (
            <span
              key={b}
              className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] px-5 py-2 text-sm font-bold text-[#0F172A]"
            >
              {b}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 5-step process */}
          <div className="mb-12 rounded-[32px] border border-[#D9E5F7] bg-white p-7 soft-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              Our 5-Step Patna Placement Engine
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS.map((step) => (
                <div
                  key={step}
                  className="flex items-start gap-2 rounded-2xl bg-[#F8FAFF] border border-[#D9E5F7] p-3.5 text-xs font-bold text-[#0F172A]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <PlacementsGridClient placements={placements} />

          {/* Upcoming Drive */}
          <div className="mt-12 rounded-[28px] border border-[#0057E7]/30 bg-[#EAF2FF] p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-6 w-6 text-[#0057E7] shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  Upcoming Patna Campus Placement Drive • Next Friday
                </h3>
                <p className="text-sm text-[#475569]">
                  8 hiring partners interviewing for Performance Marketing, SEO &amp; Social Media roles.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book-demo">
                <Button>Join Next Cohort</Button>
              </Link>
              <Link href="/">
                <Button variant="outline">Academy Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
