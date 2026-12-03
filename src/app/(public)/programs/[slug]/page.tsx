import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { getFaqs, getPrograms } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { EliteProgramCard } from "@/components/cards/EliteProgramCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return [{ slug: "elite" }, { slug: "master" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getPrograms().find((p) => p.slug === slug);
  if (!program) {
    return createMetadata({
      title: "Career Program | DDIS Academy Patna",
      description: "Flagship AI & Digital Marketing career programs in Patna.",
      path: `/programs/${slug}`,
    });
  }
  return createMetadata({
    title: `${program.name} in Patna | DDIS Academy`,
    description: program.tagline,
    path: `/programs/${program.slug}`,
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programs = getPrograms();
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  const faqs = getFaqs();

  return (
    <div className="bg-[#F8FAFF]">
      <section className="mesh-gradient border-b border-[#D9E5F7] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Programs", href: "/programs/elite" },
              { name: program.name, href: `/programs/${program.slug}` },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <Badge variant="violet">
                <Sparkles className="h-3.5 w-3.5" /> {program.badge}
              </Badge>
              <h1 className="mt-4 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                {program.name} in Patna
              </h1>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                {program.tagline}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {program.outcomes.map((role) => (
                  <span
                    key={role}
                    className="rounded-xl border border-[#D9E5F7] bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A]"
                  >
                    Target Role: {role}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/enroll/digital-marketing-master">
                  <Button size="lg">
                    Apply for Next Cohort <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/book-demo">
                  <Button size="lg" variant="outline">
                    Book 1:1 Career Counselling
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EliteProgramCard program={program} />
            </div>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0F172A] text-center">
            Program Roadmap &amp; Phases
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {program.phases.map((p) => (
              <div
                key={p.phase}
                className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow"
              >
                <span className="font-stat text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                  {p.phase} • {p.duration}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-[#0F172A]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.details}</p>
              </div>
            ))}
          </div>

          {/* Placement Support Terms */}
          <div className="mt-12 rounded-[32px] border border-[#16A34A]/30 bg-white p-8 soft-shadow">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#0F172A]">
                  Guaranteed Interview &amp; Placement Support Commitment
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Learners who maintain 85%+ attendance, submit all live ad-budget
                  projects, and clear mock interviews receive continuous recruiter
                  referrals across our 120+ Patna and pan-India hiring partners until placed.
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-xs font-semibold text-[#0F172A]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Public QR Student ID Pass Portfolio
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Weekly Resume &amp; LinkedIn Optimization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Program Admissions & Placement FAQs" />
    </div>
  );
}
