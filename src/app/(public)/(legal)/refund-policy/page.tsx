import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata = createMetadata({
  title: "Refund & Cancellation Policy | DDIS Academy Patna",
  description: "Fee refund and batch transfer policy for DDIS Academy Patna.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ name: "Refund Policy", href: "/refund-policy" }]} />
      <article className="rounded-[32px] border border-[#F1E4D6] bg-white p-8 sm:p-10 soft-shadow space-y-5 text-sm leading-relaxed text-[#475569]">
        <h1 className="text-3xl font-extrabold text-[#0F172A]">Refund Policy</h1>
        <p>
          Students who request cancellation within 7 calendar days of batch start and
          before accessing more than 2 live sessions are eligible for a refund minus
          a ₹1,000 registration processing fee, or a free batch transfer.
        </p>
        <p>Write to {siteConfig.supportEmail} with your invoice number for assistance.</p>
      </article>
    </div>
  );
}
