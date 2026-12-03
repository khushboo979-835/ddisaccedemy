import { Badge } from "@/components/ui/badge";

const BATCHES = [
  { code: "DDIS-PAT-26A", course: "Digital Marketing Master", mentor: "Aarav Verma", schedule: "Mon–Fri 10 AM", fill: "28/30" },
  { code: "DDIS-PAT-26B", course: "Elite Career Program", mentor: "Rohan Sinha", schedule: "Mon–Fri 4:30 PM", fill: "26/30" },
  { code: "DDIS-PAT-26C", course: "Generative AI Pro", mentor: "Neha Kulkarni", schedule: "Sat–Sun 11 AM", fill: "21/25" },
];

export default function AdminBatchesPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Batches &amp; Schedules</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {BATCHES.map((b) => (
          <div key={b.code} className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <Badge variant="default">{b.code}</Badge>
            <h3 className="mt-3 font-bold text-[#0F172A]">{b.course}</h3>
            <p className="text-xs text-[#64748B] mt-1">Mentor: {b.mentor}</p>
            <p className="text-xs text-[#475569] mt-1">{b.schedule}</p>
            <p className="font-stat mt-4 text-sm font-bold text-[#0284C7]">Capacity: {b.fill}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
