import { EVENTS_DATA } from "@/data/academy-data";
import { Badge } from "@/components/ui/badge";

export default function AdminEventsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Workshops &amp; Events</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {EVENTS_DATA.map((ev) => (
          <div key={ev.id} className="rounded-[26px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
            <Badge variant="teal">{ev.mode}</Badge>
            <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{ev.title}</h3>
            <p className="mt-1 text-xs text-[#64748B]">{ev.dateLabel} • Speaker: {ev.speaker}</p>
            <p className="mt-3 font-stat text-sm font-bold text-[#F97316]">{ev.seatsLeft} Seats Remaining</p>
          </div>
        ))}
      </div>
    </div>
  );
}
