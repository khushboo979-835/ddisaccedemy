import { getStudents } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { StudentsWallClient } from "@/components/students/StudentsWallClient";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "Student Success Wall & Verified Portfolios | DDIS Academy",
  description:
    "Explore verified DDIS Academy Patna student portfolios, live digital marketing projects, skills, and placement status.",
  path: "/students",
});

export default async function StudentsPage() {
  const students = await getStudents();

  return (
    <div className="bg-[#FFFBF7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Student Success", href: "/students" }]} />
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            Public ID Pass Directory
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
            Verified Student Portfolios
          </h1>
          <p className="mt-3 text-base text-[#475569]">
            Hover over any DDIS Student ID Pass to inspect their live campaign metrics
            and open their verified public portfolio.
          </p>
        </div>

        <StudentsWallClient students={students} />
      </div>
      <CtaBandSection />
    </div>
  );
}
