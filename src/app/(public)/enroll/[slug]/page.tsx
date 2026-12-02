import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { EnrollCheckoutClient } from "@/components/forms/EnrollCheckoutClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  return createMetadata({
    title: `Enroll in ${course?.title || "Course"} | DDIS Academy`,
    description: "Complete your DDIS Academy Patna course enrollment via Razorpay UPI, cards, or 0% EMI.",
    path: `/enroll/${slug}`,
    noIndex: true,
  });
}

export default async function EnrollPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <div className="mesh-gradient py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Courses", href: "/courses" },
            { name: course.title, href: `/courses/${course.slug}` },
            { name: "Enroll", href: `/enroll/${course.slug}` },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#0F172A] mb-8">
          Enroll &amp; Reserve Your Cohort Seat
        </h1>
        <EnrollCheckoutClient course={course} />
      </div>
    </div>
  );
}
