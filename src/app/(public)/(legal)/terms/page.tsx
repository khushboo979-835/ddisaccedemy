import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = createMetadata({
  title: "Terms of Service | DDIS Academy Patna",
  description: "Terms and conditions for DDIS Academy courses and LMS access.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Terms of Service", href: "/terms" }]} />
      <article className="rounded-[32px] border border-[#F1E4D6] bg-white p-8 sm:p-10 soft-shadow space-y-5 text-sm leading-relaxed text-[#475569]">
        <h1 className="text-3xl font-extrabold text-[#0F172A]">Terms of Service</h1>
        <p>
          Enrolling in any {siteConfig.name} classroom, hybrid, or online program grants
          personal, non-transferable access to our LMS recordings, templates, and live
          sessions.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A]">Placement Eligibility</h2>
        <p>
          Placement assistance requires maintaining 85%+ attendance, completing live
          assignments, and participating in scheduled mock interviews.
        </p>
      </article>
    </div>
  );
}
