import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/data-service";
import { CoursePlayerClient } from "@/components/lms/CoursePlayerClient";

export default async function StudentCoursePlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  return <CoursePlayerClient course={course} />;
}
