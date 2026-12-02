import { Calendar, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SESSIONS = [
  {
    id: "lc1",
    title: "Google Ads Search & Quality Score Lab",
    mentor: "Vikramaditya Roy",
    when: "Today • 5:00 PM IST",
    status: "LIVE_TODAY",
  },
  {
    id: "lc2",
    title: "Meta CAPI & Pixel Deduplication Workshop",
    mentor: "Ananya Mishra",
    when: "Tomorrow • 5:00 PM IST",
    status: "UPCOMING",
  },
  {
    id: "lc3",
    title: "Technical SEO Audit with Screaming Frog",
    mentor: "Rohan Sinha",
    when: "Recorded • 58 min",
    status: "RECORDED",
  },
];

export default function StudentLiveClassesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Live Classes &amp; Recordings</h2>
        <p className="text-sm text-[#475569]">Join interactive Zoom sessions or watch past Patna classroom recordings.</p>
      </div>

      <div className="space-y-4">
        {SESSIONS.map((s) => (
          <div
            key={s.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[26px] border border-[#F1E4D6] bg-white p-6 soft-shadow"
          >
            <div>
              <Badge variant={s.status === "LIVE_TODAY" ? "primary" : s.status === "UPCOMING" ? "teal" : "outline"}>
                {s.status.replace("_", " ")}
              </Badge>
              <h3 className="mt-2 text-lg font-bold text-[#0F172A]">{s.title}</h3>
              <p className="mt-1 flex items-center gap-2 text-xs text-[#475569]">
                <Calendar className="h-3.5 w-3.5 text-[#F97316]" /> {s.when} • Mentor: {s.mentor}
              </p>
            </div>
            <Button variant={s.status === "RECORDED" ? "outline" : "default"}>
              <Video className="h-4 w-4" />
              {s.status === "RECORDED" ? "Watch Recording" : "Join Zoom Room"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
