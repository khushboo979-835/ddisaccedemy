import Link from "next/link";
import { getCourses } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FoldedCourseCard } from "@/components/cards/FoldedCourseCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  return createMetadata({
    title: `${label} Courses in Patna | DDIS Academy`,
    description: `Explore job-oriented ${label} courses in Patna with live client campaigns, AI tools, and placement support at DDIS Academy.`,
    path: `/courses/category/${slug}`,
  });
}

export default async function CourseCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const courses = await getCourses();
  const filtered = courses.filter((c) => c.categorySlug === slug);
  const categoryName =
    filtered[0]?.category ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <div className="bg-[#FFFBF7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Courses", href: "/courses" },
            { name: categoryName, href: `/courses/category/${slug}` },
          ]}
        />

        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
          {categoryName} Courses in Patna
        </h1>

        <div className="mt-4 max-w-4xl space-y-3 text-sm sm:text-base leading-relaxed text-[#475569]">
          <p>
            Looking for specialized <strong>{categoryName}</strong> training in Patna?
            DDIS Academy combines agency-level frameworks, modern AI automation tools, and
            live campaign labs at our Boring Road Crossing campus so students graduate with
            verifiable project results rather than passive classroom notes.
          </p>
          <p>
            Whether you are a college undergraduate, a fresher targeting your first
            marketing offer, or a Bihar business owner scaling revenue online, our small-cohort
            mentors guide you step by step through audits, execution, analytics, and
            interview preparation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(filtered.length > 0 ? filtered : courses.slice(0, 3)).map((course) => (
            <FoldedCourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-8">
          <Link href="/courses" className="text-sm font-bold text-[#F97316] hover:underline">
            &larr; Browse All 12 Courses
          </Link>
        </div>
      </div>

      <CtaBandSection />
    </div>
  );
}
