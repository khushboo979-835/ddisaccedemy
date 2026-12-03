import { Badge } from "@/components/ui/badge";

export default function AdminAttendancePage() {
  const reports = [
    { batch: "DDIS-PAT-26A", avg: "92%", sessions: 44, status: "HEALTHY" },
    { batch: "DDIS-PAT-26B", avg: "88%", sessions: 32, status: "HEALTHY" },
    { batch: "DDIS-PAT-26C", avg: "81%", sessions: 16, status: "WATCH" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Batch Attendance Reports</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {reports.map((r) => (
          <div key={r.batch} className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <Badge variant={r.status === "HEALTHY" ? "success" : "warning"}>{r.status}</Badge>
            <h3 className="mt-3 font-bold text-[#0F172A]">{r.batch}</h3>
            <p className="font-stat mt-2 text-3xl font-extrabold text-[#0057E7]">{r.avg}</p>
            <p className="text-xs text-[#64748B] mt-1">{r.sessions} Sessions Conducted</p>
          </div>
        ))}
      </div>
    </div>
  );
}
