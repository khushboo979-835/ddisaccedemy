import { getFaqs } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "FAQs — Digital Marketing & AI Courses in Patna | DDIS",
  description:
    "Answers to common questions about digital marketing course fees in Patna, eligibility after 12th, live internships, EMI & placement support.",
  path: "/faq",
});

export default function FaqPage() {
  const faqs = getFaqs();
  return (
    <div className="bg-[#F8FAFF] pt-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      </div>
      <FaqSection faqs={faqs} title="Frequently Asked Questions (Patna Campus & LMS)" />
      <CtaBandSection />
    </div>
  );
}
