import { CheckCircle2, Rocket } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata = createMetadata({
  title: "Digital Marketing Internship in Patna | DDIS Academy",
  description:
    "Apply for a live-project digital marketing internship in Patna at DDIS Academy. Work on real SEO, Google Ads, Meta Ads & AI automation deliverables.",
  path: "/internship",
});

export default function InternshipPage() {
  return (
    <div className="bg-[#FFFBF7] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Internship", href: "/internship" }]} />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] px-3.5 py-1 text-xs font-bold text-[#C2410C]">
              <Rocket className="h-3.5 w-3.5" /> Live Agency Experience
            </span>
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Digital Marketing Internship in Patna
            </h1>
            <p className="text-base leading-relaxed text-[#475569]">
              Gain 2 to 3 months of real-world digital marketing internship experience in
              Patna working on active SEO audits, Google Search campaigns, Meta ad sets,
              and AI CRM automations for Indian clients.
            </p>
            <ul className="space-y-3 text-sm font-semibold text-[#0F172A]">
              {[
                "Verified Internship Completion & Experience Letter",
                "Weekly Agency Standups & Client KPI Ownership",
                "Performance-Based Stipend Opportunities",
                "Direct Pre-Placement Offer (PPO) Pathway",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-[32px] border border-[#F1E4D6] bg-white p-8 elevated-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Apply for Live Internship Cohort
            </h2>
            <LeadForm
              source="INTERNSHIP_APPLICATION"
              defaultCourse="Live Project Internship Track"
              ctaLabel="Submit Internship Application"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
