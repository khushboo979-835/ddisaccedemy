import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { getCourses } from "@/lib/data-service";
import { ProgressRing } from "@/components/lms/ProgressRing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function StudentMyCoursesPage() {
  const courses = (await getCourses()).slice(0, 3);
  const progressMap = [68, 40, 100];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">My Enrolled Courses</h2>
        <p className="text-sm text-[#475569]">Resume lessons, download workbooks &amp; track completion.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course, idx) => (
          <div
            key={course.id}
            className="flex flex-col justify-between rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow"
          >
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="default">{course.category}</Badge>
                <ProgressRing percent={progressMap[idx] ?? 50} size={48} />
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">{course.title}</h3>
              <p className="mt-1 text-xs text-[#64748B]">Mentor: {course.instructorName}</p>
            </div>

            <Link href={`/student/courses/${course.slug}`} className="mt-6">
              <Button className="w-full">
                <PlayCircle className="h-4 w-4" /> Open Course Player
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
