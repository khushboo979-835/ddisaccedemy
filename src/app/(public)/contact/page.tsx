import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";
import { LocationMapSection } from "@/components/sections/LocationMapSection";

export const metadata = createMetadata({
  title: "Contact DDIS Academy Patna | Chitragupta Nagar Campus",
  description:
    "Visit DDIS Academy at Chitragupta Nagar, Patna or call +91 75440 65425 for AI & Digital Marketing course fees, batch timings & demo classes.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFF]">
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "Contact Us", href: "/contact" }]} />

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                Admissions &amp; Career Desk
              </p>
              <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                Connect with DDIS Academy Patna
              </h1>
              <p className="text-sm sm:text-base text-[#475569]">
                Walk into our Chitragupta Nagar campus for a free career counselling
                session, or drop a message below.
              </p>

              <div className="space-y-4 rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow text-sm">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0057E7]" />
                  <span>{siteConfig.address.full}</span>
                </p>
                <div className="space-y-2">
                  <a href={siteConfig.phoneHref} className="flex items-center gap-3 font-semibold text-[#0F172A] hover:text-[#0057E7]">
                    <Phone className="h-5 w-5 text-[#0057E7]" /> {siteConfig.phone}
                  </a>
                  <a href={siteConfig.secondaryPhoneHref} className="flex items-center gap-3 font-semibold text-[#0F172A] hover:text-[#0057E7]">
                    <Phone className="h-5 w-5 text-[#0057E7]" /> {siteConfig.secondaryPhone}
                  </a>
                </div>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 font-semibold text-[#0F172A] break-all">
                  <Mail className="h-5 w-5 shrink-0 text-[#0057E7]" /> {siteConfig.email}
                </a>
                <p className="flex items-center gap-3 text-[#475569]">
                  <Clock className="h-5 w-5 text-[#0057E7]" /> {siteConfig.hours}
                </p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#16A34A] py-3 text-sm font-bold text-white hover:bg-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp Now
                </a>
                <div className="pt-2 text-center">
                  <Link href="/" className="text-xs font-bold text-[#0057E7] hover:underline">
                    &larr; Explore DDIS Academy Homepage
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[32px] border border-[#D9E5F7] bg-white p-8 elevated-shadow">
              <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
                Send Us a Message
              </h2>
              <LeadForm source="CONTACT_PAGE" showSlotPicker ctaLabel="Request Callback" />
            </div>
          </div>
        </div>
      </section>

      <LocationMapSection />
    </div>
  );
}
