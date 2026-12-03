import { Clock, ExternalLink, Mail, MapPin, Phone, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { getLocalBusinessJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";

export function LocationMapSection() {
  return (
    <section className="py-16 bg-white border-t border-[#D9E5F7]">
      <JsonLd data={getLocalBusinessJsonLd()} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Left Info & GMB Widget */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[32px] border border-[#D9E5F7] bg-[#F8FAFF] p-7 sm:p-8 soft-shadow">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                  Visit Our Patna Campus
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Learn Offline at Chitragupta Nagar
                </h2>

                <div className="mt-6 space-y-4 text-sm text-[#475569]">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0057E7]" />
                    <span>
                      <strong className="text-[#0F172A]">{siteConfig.name}</strong>
                      <br />
                      {siteConfig.address.full}
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#0057E7]" />
                    <span className="flex flex-wrap gap-x-3 gap-y-1">
                      <a href={siteConfig.phoneHref} className="font-semibold text-[#0F172A] hover:text-[#0057E7]">
                        {siteConfig.phone}
                      </a>
                      <a href={siteConfig.secondaryPhoneHref} className="font-semibold text-[#0F172A] hover:text-[#0057E7]">
                        {siteConfig.secondaryPhone}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-[#0057E7]" />
                    <a href={`mailto:${siteConfig.email}`} className="font-semibold text-[#0F172A] hover:text-[#0057E7] break-all">
                      {siteConfig.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-[#0057E7]" />
                    <span>{siteConfig.hours}</span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {siteConfig.patnaAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-[#D9E5F7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* GMB Reviews Widget */}
              <div className="mt-7 rounded-2xl border border-[#D9E5F7] bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                      ))}
                      <span className="font-stat ml-1.5 text-sm font-bold text-[#0F172A]">
                        {siteConfig.gmb.rating}
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {siteConfig.gmb.reviewCount}+ Verified Google Reviews
                    </p>
                  </div>
                  <a
                    href={siteConfig.gmb.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0057E7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#003899] transition-colors"
                  >
                    Review us on Google <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Google Map Embed */}
            <div className="lg:col-span-7 overflow-hidden rounded-[32px] border border-[#D9E5F7] min-h-[360px] soft-shadow">
              <iframe
                title="DDIS Academy Patna Location Map"
                src={siteConfig.gmb.mapEmbedUrl}
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
