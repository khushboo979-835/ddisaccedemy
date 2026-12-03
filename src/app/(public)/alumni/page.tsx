import { getPlacements, getStudents } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { IdPassCard } from "@/components/cards/IdPassCard";
import { TicketPlacementCard } from "@/components/cards/TicketPlacementCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "Alumni Network | Where DDIS Graduates Work",
  description:
    "Connect with DDIS Academy Patna alumni working across Schbang, Nykaa, Zomato, PhysicsWallah, TCS Digital & leading growth agencies.",
  path: "/alumni",
});

export default async function AlumniPage() {
  const [students, placements] = await Promise.all([getStudents(), getPlacements()]);
  const placedStudents = students.filter((s) => s.placementStatus === "PLACED");

  return (
    <div className="bg-[#F8FAFF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Alumni", href: "/alumni" }]} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
          Where Our Patna Alumni Work Now
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#475569]">
          Meet DDIS Academy alumni leading performance campaigns, SEO growth, and AI
          automation across India&apos;s top brands.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {placedStudents.map((st) => (
            <IdPassCard key={st.id} student={st} />
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-extrabold text-[#0F172A] mb-6">
          Recent Career Milestones
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {placements.map((pl) => (
            <TicketPlacementCard key={pl.id} placement={pl} />
          ))}
        </div>
      </div>
      <CtaBandSection />
    </div>
  );
}
