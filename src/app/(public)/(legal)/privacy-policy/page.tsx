import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = createMetadata({
  title: "Privacy Policy | DDIS Academy Patna",
  description: "Privacy Policy for DDIS Academy website and student LMS portal.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
      <article className="rounded-[32px] border border-[#F1E4D6] bg-white p-8 sm:p-10 soft-shadow space-y-5 text-sm leading-relaxed text-[#475569]">
        <h1 className="text-3xl font-extrabold text-[#0F172A]">Privacy Policy</h1>
        <p>
          {siteConfig.legalName} (&ldquo;DDIS Academy&rdquo;) respects your privacy.
          Information submitted through our counselling, demo booking, or LMS
          enrollment forms (name, phone, email, course preferences) is used solely to
          deliver academic services, counselling callbacks, and placement support.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A]">1. Data Security &amp; Payments</h2>
        <p>
          Online fee transactions are processed securely via Razorpay. We never store
          raw card or UPI PIN credentials on our servers.
        </p>
        <h2 className="text-lg font-bold text-[#0F172A]">2. Public Student Profiles</h2>
        <p>
          Student ID Pass portfolios on <code>/students</code> are opt-in and can be
          toggled private anytime from the Student LMS Profile settings.
        </p>
        <p>Contact: {siteConfig.email} • {siteConfig.address.full}</p>
      </article>
    </div>
  );
}
