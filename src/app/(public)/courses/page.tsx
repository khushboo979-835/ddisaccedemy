import Link from "next/link";
import { getCourses } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "All AI & Digital Marketing Courses in Patna | DDIS Academy",
  description:
    "Explore 12 job-oriented AI, SEO, Google Ads, Meta Ads, Social Media & Digital Marketing courses in Patna with live projects and placement support.",
  path: "/courses",
});

export default async function CoursesPage() {
  const courses = await getCourses();
  const categories = Array.from(
    new Map(courses.map((c) => [c.categorySlug, c.category])).entries()
  );

  return (
    <div className="mesh-gradient py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Courses", href: "/courses" }]} />

        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0057E7]">
            DDIS Academy Patna Curriculum
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
            AI &amp; Digital Marketing Courses in Patna
          </h1>
          <p className="mt-3 text-base text-[#475569]">
            Choose a focused 6-week specialization or enroll in our flagship 6-month
            placement-backed track. Compare courses side-by-side below.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map(([slug, name]) => (
              <Link
                key={slug}
                href={`/courses/category/${slug}`}
                className="rounded-full border border-[#D9E5F7] bg-white px-4 py-1.5 text-xs font-bold text-[#0F172A] hover:border-[#0057E7] hover:text-[#0057E7] transition-colors"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>

        <CoursesCatalogClient courses={courses} />
      </div>

      <CtaBandSection />
    </div>
  );
}
