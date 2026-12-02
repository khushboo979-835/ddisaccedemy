import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  MonitorPlay,
  PlayCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { getCourseBySlug, getCourses, getFacultyBySlug } from "@/lib/data-service";
import { createMetadata, getCourseJsonLd } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { BrochureButton } from "@/components/forms/BrochureModal";
import { FoldedCourseCard } from "@/components/cards/FoldedCourseCard";
import { FaqSection } from "@/components/sections/FaqSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) {
    return createMetadata({
      title: "Course Not Found | DDIS Academy",
      description: "Explore AI and digital marketing courses in Patna.",
      path: `/courses/${slug}`,
    });
  }
  return createMetadata({
    title: `${course.title} in Patna | DDIS Academy`,
    description: course.shortDesc,
    path: `/courses/${course.slug}`,
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const [allCourses, instructor] = await Promise.all([
    getCourses(),
    getFacultyBySlug(course.instructorSlug),
  ]);
  const related = allCourses.filter((c) => c.slug !== course.slug).slice(0, 3);

  return (
    <div className="bg-[#FFFBF7]">
      <JsonLd
        data={getCourseJsonLd({
          title: course.title,
          description: course.shortDesc,
          slug: course.slug,
          price: course.discountPrice ?? course.price,
          duration: course.duration,
          mode: course.mode,
        })}
      />

      {/* Hero */}
      <section className="mesh-gradient border-b border-[#F1E4D6] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Courses", href: "/courses" },
              { name: course.title, href: `/courses/${course.slug}` },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">{course.category}</Badge>
                <Badge variant="violet">{course.level}</Badge>
                <Badge variant="teal">
                  <Star className="h-3 w-3 fill-current" /> {course.rating} ({course.studentsCount}+ learners)
                </Badge>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                {course.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {course.shortDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-[#0F172A]">
                <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 border border-[#F1E4D6]">
                  <Clock className="h-4 w-4 text-[#F97316]" /> {course.duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 border border-[#F1E4D6]">
                  <MonitorPlay className="h-4 w-4 text-[#14B8A6]" /> {course.mode}
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 border border-[#F1E4D6]">
                  <Calendar className="h-4 w-4 text-[#7C3AED]" /> {course.nextBatchDate}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/enroll/${course.slug}`}>
                  <Button size="lg">
                    Enroll Now <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <BrochureButton courseTitle={course.title} />
              </div>
            </div>

            {/* Pricing & Batch Card */}
            <div className="lg:col-span-5 rounded-[32px] border border-[#F1E4D6] bg-white p-7 elevated-shadow">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Patna Cohort Fee &amp; Seat Status
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-stat text-4xl font-extrabold text-[#0F172A]">
                  {formatCurrency(course.discountPrice ?? course.price)}
                </span>
                {course.discountPrice && (
                  <span className="text-base text-[#94A3B8] line-through">
                    {formatCurrency(course.price)}
                  </span>
                )}
              </div>
              {course.emiInfo && (
                <p className="mt-1 text-xs font-bold text-[#14B8A6]">{course.emiInfo}</p>
              )}

              <ul className="mt-6 space-y-2.5 text-sm text-[#0F172A]">
                {course.outcomes.map((o, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-[#FFF3E8] p-4 text-xs font-semibold text-[#C2410C]">
                Only {Math.max(1, course.seatsTotal - course.seatsFilled)} seats left for {course.nextBatchDate}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link href={`/enroll/${course.slug}`}>
                  <Button className="w-full">Enroll Now</Button>
                </Link>
                <Link href="/book-demo">
                  <Button variant="outline" className="w-full">Book Free Demo</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum, Tools, Projects, Certificate & Instructor */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            {/* Modules */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                Detailed Curriculum &amp; Modules
              </h2>
              <div className="mt-5 space-y-4">
                {course.modules.map((mod, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#F1E4D6] bg-white p-6 soft-shadow"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#0F172A]">{mod.title}</h3>
                      <Badge variant="default">{mod.duration}</Badge>
                    </div>
                    <ul className="mt-4 divide-y divide-[#F1E4D6]">
                      {mod.lessons.map((lesson, lIdx) => (
                        <li
                          key={lIdx}
                          className="flex items-center justify-between py-2.5 text-sm"
                        >
                          <span className="flex items-center gap-2.5 text-[#0F172A]">
                            {lesson.type === "FILE" ? (
                              <FileText className="h-4 w-4 text-[#7C3AED]" />
                            ) : (
                              <PlayCircle className="h-4 w-4 text-[#F97316]" />
                            )}
                            {lesson.title}
                            {lesson.isFreePreview && (
                              <Badge variant="teal">Free Preview</Badge>
                            )}
                          </span>
                          <span className="text-xs text-[#64748B]">{lesson.duration}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Projects */}
            <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-7 soft-shadow">
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                Live Portfolio Projects You Will Build
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl bg-[#FFFBF7] border border-[#F1E4D6] p-4 text-sm font-semibold text-[#0F172A]"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    {proj}
                  </div>
                ))}
              </div>
            </div>

            {/* Certificate Preview */}
            <div className="rounded-[28px] border border-[#F97316]/30 bg-gradient-to-br from-[#FFF3E8] to-white p-7 soft-shadow flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <Badge variant="primary">QR-Verified Credential</Badge>
                <h3 className="mt-3 text-xl font-extrabold text-[#0F172A]">
                  DDIS Academy Industry Certificate
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Every graduate receives a unique QR-verifiable certificate hosted on{" "}
                  <code className="text-[#C2410C]">/verify/[id]</code> that employers can authenticate in 1 click.
                </p>
              </div>
              <div className="flex h-32 w-48 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F97316] bg-white p-4 text-center">
                <Award className="h-9 w-9 text-[#F97316]" />
                <p className="mt-1 text-xs font-bold text-[#0F172A]">DDIS CERTIFIED</p>
                <p className="text-[10px] text-[#64748B]">Sample QR Preview</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Tools + Instructor */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
              <h3 className="text-base font-extrabold text-[#0F172A]">Tools Covered</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {course.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-xl bg-[#FFF3E8] px-3 py-1.5 text-xs font-bold text-[#C2410C]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {instructor && (
              <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  Course Lead Mentor
                </p>
                <div className="mt-4 flex items-center gap-3.5">
                  <Image
                    src={instructor.photo}
                    alt={instructor.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-2xl object-cover"
                  />
                  <div>
                    <Link
                      href={`/faculty/${instructor.slug}`}
                      className="text-base font-bold text-[#0F172A] hover:text-[#F97316]"
                    >
                      {instructor.name}
                    </Link>
                    <p className="text-xs text-[#475569]">{instructor.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#475569]">{instructor.bio}</p>
              </div>
            )}
          </aside>
        </div>
      </section>

      {course.faqs.length > 0 && (
        <FaqSection faqs={course.faqs} title={`${course.title} FAQs`} />
      )}

      {/* Related Courses */}
      <section className="py-12 border-t border-[#F1E4D6] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0F172A] mb-6">
            Related Programs in Patna
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((c) => (
              <FoldedCourseCard key={c.id} course={c} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
