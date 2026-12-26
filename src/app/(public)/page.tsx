import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Wrench } from "lucide-react";
import {
  getBlogPosts,
  getCourses,
  getFaculty,
  getFaqs,
  getPlacements,
  getPrograms,
  getStudents,
  getTestimonials,
} from "@/lib/data-service";
import { HIRING_PARTNERS, TOOLS_STACK } from "@/data/academy-data";
import { siteConfig } from "@/lib/site-config";
import { createMetadata } from "@/lib/seo";
import { HomeHeroClient } from "@/components/sections/HomeHeroClient";
import { Marquee } from "@/components/animations/Marquee";
import { Reveal } from "@/components/animations/Reveal";
import { StatsBento } from "@/components/sections/StatsBento";
import { FoldedCourseCard } from "@/components/cards/FoldedCourseCard";
import { WhyDdisSection } from "@/components/sections/WhyDdisSection";
import { LearningJourneySection } from "@/components/sections/LearningJourneySection";
import { EliteProgramCard } from "@/components/cards/EliteProgramCard";
import { IdPassCard } from "@/components/cards/IdPassCard";
import { TicketPlacementCard } from "@/components/cards/TicketPlacementCard";
import { SpotlightFacultyCard } from "@/components/cards/SpotlightFacultyCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { MagazineBlogCard } from "@/components/cards/MagazineBlogCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { LocationMapSection } from "@/components/sections/LocationMapSection";
import { CtaBandSection } from "@/components/sections/CtaBandSection";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Best AI & Digital Marketing Course in Patna | DDIS Academy",
  description:
    "Top AI & Digital Marketing institute in Patna. Master SEO, Google Ads, Meta Ads & AI automation with live budgets, internship & 100% placement support.",
  path: "/",
  ogImage: `${siteConfig.url}/api/og`,
});

export default async function HomePage() {
  const [courses, students, placements, faculty, testimonials, blogs] =
    await Promise.all([
      getCourses(),
      getStudents(),
      getPlacements(),
      getFaculty(),
      getTestimonials(),
      getBlogPosts(),
    ]);
  const programs = getPrograms();
  const faqs = getFaqs();

  return (
    <>
      {/* 1. Hero */}
      <HomeHeroClient />

      {/* 2. Trust Marquee */}
      <section className="border-y border-[#D9E5F7] bg-white py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#64748B]">
            Hiring Partners &amp; Industry Tools Taught at DDIS Patna
          </p>
        </div>
        <Marquee>
          {HIRING_PARTNERS.map((brand) => (
            <div
              key={brand}
              className="flex items-center gap-2 rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] px-5 py-2.5 text-sm font-bold text-[#0F172A]"
            >
              <span className="h-2 w-2 rounded-full bg-[#0057E7]" />
              {brand}
            </div>
          ))}
        </Marquee>
      </section>

      {/* 3. Count-up Stats Bento */}
      <StatsBento />

      {/* 4. Courses Showcase (Folded Corner Cards) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                Job-Oriented Courses in Patna
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Pick Your Career Specialization
              </h2>
            </div>
            <Link href="/courses">
              <Button variant="outline">
                View All {courses.length} Courses <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.slice(0, 6).map((course) => (
              <FoldedCourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why DDIS */}
      <WhyDdisSection />

      {/* 6. Learning Journey Timeline */}
      <LearningJourneySection />

      {/* 7. Elite & Master Career Programs */}
      <section className="py-16 bg-gradient-to-b from-[#EAF2FF]/50 to-[#F8FAFF]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8]">
              Flagship Career Tracks
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Elite &amp; Master Career Programs
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Long-format classroom + hybrid tracks with live agency internships and dedicated placement drives.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {programs.map((program) => (
              <EliteProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Student Success Wall (ID Pass Cards) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Verified Portfolios
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Student Success Wall
              </h2>
            </div>
            <Link href="/students">
              <Button variant="outline">
                Explore Student IDs <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {students.slice(0, 3).map((student) => (
              <IdPassCard key={student.id} student={student} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Placement Ticket Slider (Boarding-Pass Cards) */}
      <section className="py-16 bg-white border-y border-[#D9E5F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#16A34A]">
                Recent Offers &amp; Packages
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Verified Placement Boarding Passes
              </h2>
            </div>
            <Link href="/placements">
              <Button variant="outline">
                All Placements <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {placements.slice(0, 4).map((pl) => (
              <TicketPlacementCard key={pl.id} placement={pl} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Faculty Spotlight */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                Practitioner Mentors
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Learn From Industry Leaders
              </h2>
            </div>
            <Link href="/faculty">
              <Button variant="outline">
                Meet All {faculty.length} Mentors <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {faculty.slice(0, 4).map((member) => (
              <SpotlightFacultyCard key={member.id} faculty={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Tools You Will Master */}
      <section className="py-14 bg-[#0F172A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                <Wrench className="h-3.5 w-3.5" /> 30+ Martech &amp; AI Tools
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Tools You Will Master Hands-On
              </h2>
            </div>
            <span className="text-xs text-slate-300">
              Guided lab access included in every Patna cohort
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {TOOLS_STACK.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#0057E7] transition-colors"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#0057E7]">
                  {tool.category}
                </p>
                <p className="mt-1 text-sm font-bold text-white">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Demo Class & Counselling Form */}
      <section className="py-16 mesh-gradient">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#0057E7] border border-[#D9E5F7]">
                <Sparkles className="h-3.5 w-3.5" /> Free Career Counselling in Patna
              </span>
              <h2 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Book Your Free AI &amp; Digital Marketing Demo Class
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                Not sure whether to choose SEO, Performance Marketing, or the 6-Month
                Elite Career Program? Speak 1-on-1 with our Chitragupta Nagar academic mentor
                and attend a live session free.
              </p>
              <ul className="space-y-2.5 text-sm font-semibold text-[#0F172A]">
                {[
                  "Personal skill & salary roadmap session",
                  "Tour our Chitragupta Nagar live ads lab & LMS",
                  "Check scholarship & 0% EMI eligibility",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[32px] border border-[#D9E5F7] bg-white p-6 sm:p-8 elevated-shadow">
                <h3 className="text-xl font-extrabold text-[#0F172A] mb-4">
                  Reserve Your Free Demo Seat
                </h3>
                <LeadForm source="HOME_DEMO_FORM" showSlotPicker />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Testimonials */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 14. Blog Highlights */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
                Learn &amp; Stay Ahead
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Patna AI &amp; Marketing Career Guides
              </h2>
            </div>
            <Link href="/blog">
              <Button variant="outline">
                Read All Guides <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {blogs.slice(0, 4).map((post) => (
              <MagazineBlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 15. FAQ */}
      <FaqSection faqs={faqs} title="Patna Digital Marketing & AI FAQs" />

      {/* 16. Location Block + GMB */}
      <LocationMapSection />

      {/* 17. Final CTA Band */}
      <CtaBandSection />
    </>
  );
}
