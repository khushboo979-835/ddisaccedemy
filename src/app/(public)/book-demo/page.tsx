import { Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata = createMetadata({
  title: "Book a Free AI & Digital Marketing Demo Class | DDIS Patna",
  description:
    "Reserve your free offline or live online demo class at DDIS Academy Patna. Experience live campaign labs and get a personalized career plan.",
  path: "/book-demo",
});

export default function BookDemoPage() {
  return (
    <div className="mesh-gradient py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Book Free Demo", href: "/book-demo" }]} />

        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#F97316] border border-[#F1E4D6]">
              <Sparkles className="h-3.5 w-3.5" /> Free 60-Minute Live Session
            </span>
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Book Your Free Demo Class in Patna
            </h1>
            <p className="text-base text-[#475569]">
              Pick your preferred weekday or weekend slot at our Boring Road Crossing
              campus or join live via Zoom.
            </p>
            <div className="rounded-3xl border border-[#F1E4D6] bg-white p-6 space-y-3 soft-shadow">
              <p className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Calendar className="h-4 w-4 text-[#F97316]" /> What Happens in the Demo?
              </p>
              {[
                "Live walkthrough of Google Ads, Meta Ads & AI automation tools",
                "1-on-1 career roadmap & course fee / EMI counselling",
                "Free access to our 100+ AI Marketing Prompt Pack",
              ].map((item) => (
                <p key={item} className="flex items-center gap-2 text-sm text-[#475569]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" /> {item}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-[32px] border border-[#F1E4D6] bg-white p-8 elevated-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Choose Your Demo Slot
            </h2>
            <LeadForm source="DEMO_BOOKING" showSlotPicker ctaLabel="Confirm Free Demo Seat" />
          </div>
        </div>
      </div>
    </div>
  );
}
