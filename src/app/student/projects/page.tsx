import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const PROJECTS = [
  {
    title: "Patna Dental Clinic Lead Funnel",
    metric: "4.2x ROAS • 180 Leads",
    status: "APPROVED",
    summary: "Built landing page, GTM tracking, and launched Search + Meta lead campaigns.",
  },
  {
    title: "Local Bakery Google Maps Sprint",
    metric: "#1 Local Pack in Chitragupta Nagar",
    status: "IN_REVIEW",
    summary: "Optimized GMB categories, weekly posts, citations & review QR flow.",
  },
];

export default function StudentProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Live Projects &amp; Portfolio</h2>
        <p className="text-sm text-[#475569]">Approved projects automatically display on your public Student ID Pass.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <div key={p.title} className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <div className="flex items-center justify-between">
              <Badge variant={p.status === "APPROVED" ? "success" : "warning"}>{p.status}</Badge>
              <span className="font-stat text-xs font-bold text-[#0284C7]">{p.metric}</span>
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-[#0F172A] flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-[#0057E7]" /> {p.title}
            </h3>
            <p className="mt-2 text-sm text-[#475569]">{p.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
