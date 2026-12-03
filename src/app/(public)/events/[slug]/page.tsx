import { notFound } from "next/navigation";
import { Calendar, MapPin, User } from "lucide-react";
import { getEvents } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { LeadForm } from "@/components/forms/LeadForm";

export async function generateStaticParams() {
  return getEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = getEvents().find((e) => e.slug === slug);
  if (!ev) {
    return createMetadata({
      title: "Workshop | DDIS Academy",
      description: "Live workshop at DDIS Academy Patna.",
      path: `/events/${slug}`,
    });
  }
  return createMetadata({
    title: `${ev.title} | DDIS Academy`,
    description: ev.description,
    path: `/events/${ev.slug}`,
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = getEvents().find((e) => e.slug === slug);
  if (!ev) notFound();

  return (
    <div className="bg-[#F8FAFF] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Events", href: "/events" },
            { name: ev.title, href: `/events/${ev.slug}` },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              {ev.title}
            </h1>
            <p className="text-base text-[#475569]">{ev.description}</p>
            <div className="rounded-3xl border border-[#D9E5F7] bg-white p-6 space-y-3 text-sm font-semibold text-[#0F172A]">
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0057E7]" /> {ev.dateLabel}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0284C7]" /> {ev.mode}
              </p>
              <p className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#1D4ED8]" /> Speaker: {ev.speaker}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[32px] border border-[#D9E5F7] bg-white p-7 elevated-shadow">
            <h2 className="text-xl font-extrabold text-[#0F172A] mb-4">
              Register Free Pass
            </h2>
            <LeadForm
              source={`EVENT_${ev.slug}`}
              defaultCourse={ev.title}
              ctaLabel="Confirm Free Workshop Seat"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
