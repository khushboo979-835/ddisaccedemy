import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, IndianRupee, MapPin, Sparkles } from "lucide-react";
import { PATNA_SEO_PAGES } from "@/data/patna-seo-pages";
import { createMetadata, getCourseJsonLd, getLocalBusinessJsonLd } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PATNA_SEO_PAGES).map((cityCourse) => ({ cityCourse }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cityCourse: string }>;
}) {
  const { cityCourse } = await params;
  const page = PATNA_SEO_PAGES[cityCourse];
  if (!page) {
    return createMetadata({
      title: "Course in Patna | DDIS Academy",
      description: "Digital marketing and AI courses in Patna.",
      path: `/${cityCourse}`,
    });
  }
  return createMetadata({
    title: page.metaTitle,
    description: page.metaDesc,
    path: `/${page.slug}`,
    keywords: [page.keyword, "Patna", "Bihar", "Chitragupta Nagar"],
  });
}

export default async function LocalSeoLandingPage({
  params,
}: {
  params: Promise<{ cityCourse: string }>;
}) {
  const { cityCourse } = await params;
  const page = PATNA_SEO_PAGES[cityCourse];
  if (!page) notFound();

  const otherPages = Object.values(PATNA_SEO_PAGES).filter(
    (p) => p.slug !== page.slug
  );

  return (
    <div className="bg-[#F8FAFF]">
      <JsonLd
        data={[
          getLocalBusinessJsonLd(),
          getCourseJsonLd({
            title: page.h1,
            description: page.metaDesc,
            slug: page.slug,
            price: page.fee,
            duration: page.duration,
            mode: "Offline + Live Hybrid",
          }),
        ]}
      />

      {/* Local SEO Hero */}
      <section className="mesh-gradient border-b border-[#D9E5F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: page.keyword, href: `/${page.slug}` }]} />

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">
                  <MapPin className="h-3.5 w-3.5" /> Chitragupta Nagar, Patna
                </Badge>
                <Badge variant="violet">
                  <Sparkles className="h-3.5 w-3.5" /> {page.badge}
                </Badge>
              </div>

              <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                {page.h1}
              </h1>
              <p className="text-base leading-relaxed text-[#475569]">
                {page.heroSummary}
              </p>

              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                <div className="rounded-2xl border border-[#D9E5F7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase text-[#64748B]">Duration</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-extrabold text-[#0F172A]">
                    <Clock className="h-4 w-4 text-[#0057E7]" /> {page.duration}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D9E5F7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase text-[#64748B]">Course Fee</p>
                  <p className="mt-1 flex items-center gap-1 font-stat text-sm font-extrabold text-[#0057E7]">
                    <IndianRupee className="h-4 w-4" /> {formatCurrency(page.fee)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D9E5F7] bg-white p-4">
                  <p className="text-[11px] font-bold uppercase text-[#64748B]">Avg Package</p>
                  <p className="mt-1 font-stat text-sm font-extrabold text-[#16A34A]">
                    {page.salaryRange}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/enroll/digital-marketing-master">
                  <Button size="lg">
                    Enroll Now <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button size="lg" variant="outline">
                    Compare All Courses
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[32px] border border-[#D9E5F7] bg-white p-7 elevated-shadow">
              <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
                Book Free {page.keyword} Demo
              </h2>
              <LeadForm
                source={`SEO_${page.slug}`}
                defaultCourse={page.h1}
                showSlotPicker
                ctaLabel="Get Syllabus & Free Demo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus + Tools */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            {page.sections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow"
              >
                <h2 className="text-2xl font-extrabold text-[#0F172A]">{sec.heading}</h2>
                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {sec.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow">
              <h2 className="text-xl font-extrabold text-[#0F172A]">Syllabus Highlights</h2>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-[#0F172A]">
                {page.modules.map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow">
              <h2 className="text-xl font-extrabold text-[#0F172A]">Tools Covered</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {page.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-xl bg-[#EAF2FF] px-3 py-1.5 text-xs font-bold text-[#003899]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow">
              <h2 className="text-base font-extrabold text-[#0F172A]">
                Nearby Patna Areas We Serve
              </h2>
              <p className="mt-2 text-xs text-[#475569]">
                Easy commute via Chitragupta Nagar from {siteConfig.patnaAreas.join(", ")}.
              </p>
              <div className="mt-4 border-t border-[#D9E5F7] pt-4">
                <p className="text-xs font-bold uppercase text-[#0057E7]">
                  Explore Other Patna Tracks
                </p>
                <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#0F172A]">
                  <li>
                    <Link href="/" className="text-[#0057E7] hover:underline">
                      &larr; DDIS Academy Homepage (All Courses &amp; Placements)
                    </Link>
                  </li>
                  {otherPages.map((op) => (
                    <li key={op.slug}>
                      <Link href={`/${op.slug}`} className="hover:text-[#0057E7]">
                        &rarr; {op.keyword}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection faqs={page.faqs} title={`${page.keyword} — FAQs`} />
      <LocationMapSection />
    </div>
  );
}
