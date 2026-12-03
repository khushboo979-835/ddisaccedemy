import { Download, Sparkles } from "lucide-react";
import { getResources } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";
import { Badge } from "@/components/ui/badge";

export const metadata = createMetadata({
  title: "Free SEO Checklists & AI Prompt Packs | DDIS Academy",
  description:
    "Download free SEO audit checklists, 100+ ChatGPT prompts for marketers, and Google/Meta Ads ROAS calculators.",
  path: "/resources",
});

export default function ResourcesPage() {
  const resources = getResources();

  return (
    <div className="bg-[#F8FAFF] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Free Resources", href: "/resources" }]} />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
              Free Agency Toolkits
            </p>
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Free Templates, Checklists &amp; AI Prompts
            </h1>

            <div className="space-y-4 pt-2">
              {resources.map((r) => (
                <div
                  key={r.id}
                  className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="violet">
                      <Sparkles className="h-3 w-3" /> {r.category}
                    </Badge>
                    <span className="font-stat text-xs font-bold text-[#64748B]">
                      <Download className="inline h-3.5 w-3.5 mr-1 text-[#0057E7]" />
                      {r.downloads.toLocaleString("en-IN")} downloads
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-[#0F172A]">{r.title}</h2>
                  <p className="mt-1 text-sm text-[#475569]">{r.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[32px] border border-[#D9E5F7] bg-white p-8 elevated-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-2">
              Unlock All 3 Free Toolkits
            </h2>
            <p className="text-xs text-[#64748B] mb-5">
              Enter your details to receive the instant Google Drive / PDF bundle on WhatsApp &amp; Email.
            </p>
            <LeadForm
              source="RESOURCE_BUNDLE"
              defaultCourse="Free AI & SEO Toolkit Bundle"
              ctaLabel="Send Free Toolkits Now"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
