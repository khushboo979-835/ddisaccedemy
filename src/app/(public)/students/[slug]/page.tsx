import { notFound } from "next/navigation";
import Image from "next/image";
import QRCode from "qrcode";
import { Award, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { getStudentBySlug, getStudents } from "@/lib/data-service";
import { createMetadata, getPersonJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  const students = await getStudents();
  return students.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const student = await getStudentBySlug(slug);
  if (!student) {
    return createMetadata({
      title: "Student Portfolio | DDIS Academy",
      description: "Verified DDIS Academy student portfolio.",
      path: `/students/${slug}`,
    });
  }
  return createMetadata({
    title: `${student.name} | DDIS Academy Certified Portfolio`,
    description: student.bio,
    path: `/students/${student.slug}`,
  });
}

export default async function StudentProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const student = await getStudentBySlug(slug);
  if (!student || !student.isPublic) notFound();

  const qrSvg = await QRCode.toString(`${siteConfig.url}/students/${student.slug}`, {
    type: "svg",
    margin: 1,
    width: 110,
  });

  return (
    <div className="bg-[#F8FAFF] py-10">
      <JsonLd
        data={getPersonJsonLd({
          name: student.name,
          role: student.role || student.courseName,
          bio: student.bio,
          slug: student.slug,
          type: "student",
        })}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Students", href: "/students" },
            { name: student.name, href: `/students/${student.slug}` },
          ]}
        />

        <div className="rounded-[32px] border border-[#D9E5F7] bg-white p-7 sm:p-10 elevated-shadow">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <Image
                src={student.photo}
                alt={student.name}
                width={96}
                height={96}
                className="h-24 w-24 rounded-3xl object-cover border-4 border-[#EAF2FF]"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default">{student.batchCode}</Badge>
                  <Badge variant={student.placementStatus === "PLACED" ? "success" : "teal"}>
                    {student.placementStatus.replace(/_/g, " ")}
                  </Badge>
                </div>
                <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A]">{student.name}</h1>
                <p className="text-sm font-semibold text-[#475569]">{student.courseName}</p>
                {student.company && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#16A34A]">
                    <CheckCircle2 className="h-4 w-4" /> {student.role} @ {student.company}
                  </p>
                )}
              </div>
            </div>

            <div
              className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] p-2.5 text-center"
              title="Scan to verify DDIS Student ID"
            >
              <div dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <p className="mt-1 text-[10px] font-bold text-[#64748B]">SCAN TO VERIFY</p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#475569]">{student.bio}</p>

          <div className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0057E7]">
              Verified Skills
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {student.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-[#D9E5F7] bg-[#F8FAFF] px-3.5 py-1.5 text-xs font-bold text-[#0F172A]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              Live Campaign Projects
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {student.projects.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[#0057E7]" /> {p.title}
                    </h3>
                    {p.metric && (
                      <span className="font-stat rounded-full bg-[#0284C7]/15 px-2.5 py-0.5 text-xs font-bold text-[#0369A1]">
                        {p.metric}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[#475569]">{p.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D9E5F7] pt-6">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <Award className="h-5 w-5 text-[#0057E7]" />
              {student.certificatesCount} Verified Certificates Earned
            </div>
            {student.socials?.linkedin && (
              <a
                href={student.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057E7] hover:underline"
              >
                LinkedIn Profile <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
