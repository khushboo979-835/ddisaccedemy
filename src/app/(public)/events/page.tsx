import Link from "next/link";
import { ArrowRight, Calendar, MapPin, User } from "lucide-react";
import { getEvents } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Free Workshops & Webinars in Patna | DDIS Academy",
  description:
    "Join upcoming live AI & Digital Marketing workshops, SEO clinics, and weekend masterclasses at DDIS Academy Patna.",
  path: "/events",
});

export default function EventsPage() {
  const events = getEvents();

  return (
    <div className="bg-[#F8FAFF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Events & Workshops", href: "/events" }]} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
          Free AI &amp; Marketing Workshops
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#475569]">
          Attend live weekend bootcamps at our Chitragupta Nagar campus or online.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {events.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">Free Registration</Badge>
                  <span className="font-stat text-xs font-bold text-[#16A34A]">
                    {ev.seatsLeft} Seats Left
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold text-[#0F172A]">{ev.title}</h2>
                <p className="mt-2 text-sm text-[#475569]">{ev.description}</p>

                <div className="mt-5 space-y-2 text-xs font-semibold text-[#475569]">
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

              <div className="mt-6">
                <Link href={`/events/${ev.slug}`}>
                  <Button className="w-full">
                    Reserve Free Seat <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
