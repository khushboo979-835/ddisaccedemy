import { Building2, CheckCircle2, Users } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata = createMetadata({
  title: "Hire Pre-Trained AI & Digital Marketers | DDIS Academy",
  description:
    "Recruit job-ready SEO, Google Ads, Meta Ads, and AI Marketing talent from DDIS Academy Patna at zero placement fee.",
  path: "/hire-from-us",
});

export default function HireFromUsPage() {
  return (
    <div className="bg-[#FFFBF7] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Hire From Us", href: "/hire-from-us" }]} />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
              Zero-Cost Campus &amp; Remote Hiring
            </p>
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Hire Pre-Trained AI &amp; Digital Marketing Talent
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">
              Skip months of onboarding. DDIS Academy graduates bring hands-on experience
              running live Google Ads, Meta campaigns, technical SEO audits, and AI
              content workflows.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-2xl border border-[#F1E4D6] bg-white p-5 soft-shadow">
                <Users className="h-6 w-6 text-[#F97316]" />
                <p className="mt-3 font-bold text-[#0F172A]">48-Hour Shortlist</p>
                <p className="mt-1 text-xs text-[#475569]">
                  Curated Student ID Pass portfolios matching your exact skill stack.
                </p>
              </div>
              <div className="rounded-2xl border border-[#F1E4D6] bg-white p-5 soft-shadow">
                <Building2 className="h-6 w-6 text-[#14B8A6]" />
                <p className="mt-3 font-bold text-[#0F172A]">Zero Recruitment Fee</p>
                <p className="mt-1 text-xs text-[#475569]">
                  Available for full-time roles and 3-month internships across India.
                </p>
              </div>
            </div>
            <ul className="space-y-2 text-sm font-semibold text-[#0F172A]">
              {[
                "Performance Marketers (Google & Meta Ads)",
                "Technical & Local SEO Executives",
                "AI Content & Social Media Strategists",
              ].map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-[32px] border border-[#F1E4D6] bg-white p-8 elevated-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Submit Your Hiring Requirement
            </h2>
            <LeadForm
              source="RECRUITER"
              defaultCourse="Hire Performance Marketing / SEO Talent"
              ctaLabel="Request Candidate Portfolios"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
