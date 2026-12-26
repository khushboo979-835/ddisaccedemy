import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FoldedCourseCard } from "@/components/cards/FoldedCourseCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export async function generateStaticParams() {
  const courses = await getCourses();
  return Array.from(new Set(courses.map((c) => c.categorySlug))).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const courses = await getCourses();
  const match = courses.find((c) => c.categorySlug === slug);
  if (!match) {
    return createMetadata({
      title: "Category Not Found | DDIS Academy",
      description: "Explore AI and Digital Marketing courses in Patna.",
      path: `/courses/category/${slug}`,
      noIndex: true,
    });
  }
  return createMetadata({
    title: `${match.category} Courses in Patna | DDIS Academy`,
    description: `Explore job-oriented ${match.category} courses in Patna with live client campaigns, AI tools, and placement support at DDIS Academy.`,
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
  if (filtered.length === 0) notFound();

  const categoryName = filtered[0].category;

  return (
    <div className="bg-[#F8FAFF] py-10">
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
            live campaign labs at our Chitragupta Nagar campus so students graduate with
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
          {filtered.map((course) => (
            <FoldedCourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="mt-8">
          <Link href="/courses" className="text-sm font-bold text-[#0057E7] hover:underline">
            &larr; Browse All {courses.length} Courses
          </Link>
        </div>
      </div>

      <CtaBandSection />
    </div>
  );
}
