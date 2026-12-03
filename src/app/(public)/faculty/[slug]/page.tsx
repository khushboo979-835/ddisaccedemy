import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Award, Briefcase, Users } from "lucide-react";
import { getFaculty, getFacultyBySlug } from "@/lib/data-service";
import { createMetadata, getPersonJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  const all = await getFaculty();
  return all.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = await getFacultyBySlug(slug);
  if (!f) {
    return createMetadata({
      title: "Faculty Mentor | DDIS Academy",
      description: "Industry mentor profile at DDIS Academy Patna.",
      path: `/faculty/${slug}`,
    });
  }
  return createMetadata({
    title: `${f.name} — ${f.title} | DDIS Academy`,
    description: f.bio,
    path: `/faculty/${f.slug}`,
  });
}

export default async function FacultyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = await getFacultyBySlug(slug);
  if (!f) notFound();

  return (
    <div className="bg-[#F8FAFF] py-10">
      <JsonLd
        data={getPersonJsonLd({
          name: f.name,
          role: f.title,
          bio: f.bio,
          slug: f.slug,
          type: "faculty",
        })}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Faculty", href: "/faculty" },
            { name: f.name, href: `/faculty/${f.slug}` },
          ]}
        />

        <div className="rounded-[32px] border border-[#D9E5F7] bg-white p-8 sm:p-10 elevated-shadow">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <Image
              src={f.photo}
              alt={f.name}
              width={112}
              height={112}
              className="h-28 w-28 rounded-3xl object-cover border-4 border-[#EAF2FF]"
            />
            <div>
              <Badge variant="default">{f.experienceYears}+ Years Experience</Badge>
              <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A]">{f.name}</h1>
              <p className="text-base font-semibold text-[#0057E7]">{f.title}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-[#475569]">
                <Users className="h-4 w-4 text-[#0284C7]" /> {f.studentsMentored.toLocaleString("en-IN")}+ Students Mentored
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#475569]">{f.bio}</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#0057E7]" /> Experience Timeline
              </h2>
              <ul className="mt-4 space-y-3">
                {f.timeline.map((t, idx) => (
                  <li key={idx} className="border-l-2 border-[#0057E7] pl-3">
                    <p className="text-xs font-bold text-[#0057E7]">{t.period}</p>
                    <p className="text-sm font-bold text-[#0F172A]">{t.role}</p>
                    <p className="text-xs text-[#64748B]">{t.org}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] p-6">
              <h2 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
                <Award className="h-4 w-4 text-[#1D4ED8]" /> Courses Taught &amp; Specialties
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {f.specialties.map((s) => (
                  <Badge key={s} variant="violet">{s}</Badge>
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm font-semibold text-[#0F172A]">
                {f.coursesTaught.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/book-demo">
              <Button size="lg">Book a Free Demo Session with {f.name.split(" ")[0]}</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
