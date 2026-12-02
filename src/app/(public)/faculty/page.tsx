import { getFaculty } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SpotlightFacultyCard } from "@/components/cards/SpotlightFacultyCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "Faculty & Industry Mentors | DDIS Academy Patna",
  description:
    "Meet DDIS Academy Patna mentors from Razorpay, Nykaa, Schbang, PhysicsWallah & Performics teaching AI and Digital Marketing.",
  path: "/faculty",
});

export default async function FacultyPage() {
  const faculty = await getFaculty();

  return (
    <div className="bg-[#FFFBF7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Faculty", href: "/faculty" }]} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
          Learn From Active Industry Mentors
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#475569]">
          Our Patna mentors bring 6–10+ years of hands-on performance marketing, SEO,
          AI automation, and design leadership.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.map((f) => (
            <SpotlightFacultyCard key={f.id} faculty={f} />
          ))}
        </div>
      </div>
      <CtaBandSection />
    </div>
  );
}
