import Link from "next/link";
import Image from "next/image";
import { Award, CheckCircle2, HeartHandshake, Target, Users } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { getFaculty, getGallery } from "@/lib/data-service";
import { SpotlightFacultyCard } from "@/components/cards/SpotlightFacultyCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "About DDIS Academy | AI & Digital Marketing Institute Patna",
  description:
    "Discover DDIS Academy's story, mission, Chitragupta Nagar Patna campus, industry mentors, and 450+ placement outcomes.",
  path: "/about",
});

export default async function AboutPage() {
  const [faculty, gallery] = await Promise.all([getFaculty(), getGallery()]);

  return (
    <div className="bg-[#F8FAFF]">
      <section className="mesh-gradient border-b border-[#D9E5F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
              Our Story • Chitragupta Nagar, Patna
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Building Bihar&apos;s Finest AI &amp; Digital Marketing Talent
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              DDIS Academy was founded with one clear mission: students in Patna and
              across Bihar deserve the exact same agency-grade training, live ad budgets,
              and AI martech tools taught in metro hubs—without having to leave home first.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "Empower 10,000+ youth and business owners across Bihar with practical AI, SEO, and performance marketing skills.",
            },
            {
              icon: HeartHandshake,
              title: "Practice-First Pedagogy",
              desc: "Every cohort launches real campaigns, runs live website audits, and builds verifiable public portfolios.",
            },
            {
              icon: Award,
              title: "Outcome Accountability",
              desc: "450+ verified placements across Schbang, Nykaa, Zomato, PhysicsWallah, TCS Digital & regional leaders.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#0057E7]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-xl font-extrabold text-[#0F172A]">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Founder Note */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] border border-[#D9E5F7] bg-white p-8 sm:p-10 soft-shadow grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=600&fit=crop"
                alt="Aarav Verma Founder DDIS Academy Patna"
                width={600}
                height={600}
                className="h-72 w-full rounded-3xl object-cover"
              />
            </div>
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2FF] px-3 py-1 text-xs font-bold text-[#003899]">
                <Users className="h-3.5 w-3.5" /> Founder&apos;s Note
              </span>
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                &ldquo;Skills Beat Degrees When Backed By Live Execution.&rdquo;
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                When we started DDIS Academy in Patna, hiring managers repeatedly told us
                freshers knew theory definitions of SEO and Google Ads but had never
                opened a real Meta Business Manager or Google Tag Manager container. We
                rebuilt everything around live client labs, AI workflows, and real portfolios.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold text-[#0F172A]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Aarav Verma, Founder
                </span>
                <span className="text-[#0057E7]">Ex-Schbang • 10+ Yrs Performance Media</span>
              </div>
            </div>
          </div>
        </div>

        {/* Campus Infrastructure */}
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Chitragupta Nagar Campus &amp; Live Labs
            </h2>
            <Link href="/gallery" className="text-sm font-bold text-[#0057E7] hover:underline">
              Full Gallery &rarr;
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 3).map((g) => (
              <div
                key={g.id}
                className="overflow-hidden rounded-[26px] border border-[#D9E5F7] bg-white soft-shadow"
              >
                <Image src={g.mediaUrl} alt={g.title} width={600} height={400} className="h-52 w-full object-cover" />
                <p className="p-4 text-sm font-bold text-[#0F172A]">{g.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Faculty */}
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A] mb-6">
            Meet Our Core Mentors
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.slice(0, 4).map((f) => (
              <SpotlightFacultyCard key={f.id} faculty={f} />
            ))}
          </div>
        </div>
      </section>

      <CtaBandSection />
    </div>
  );
}
