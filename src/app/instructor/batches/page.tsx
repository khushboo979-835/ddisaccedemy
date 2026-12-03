import { Badge } from "@/components/ui/badge";

const BATCHES = [
  { code: "DDIS-PAT-26A", course: "AI & Digital Marketing Master", schedule: "Mon–Fri • 10:00 AM", learners: 28, mode: "Offline Patna" },
  { code: "DDIS-PAT-26B", course: "Elite Career Program", schedule: "Mon–Fri • 4:30 PM", learners: 26, mode: "Hybrid" },
  { code: "DDIS-PAT-26C", course: "Generative AI Automation Pro", schedule: "Sat–Sun • 11:00 AM", learners: 24, mode: "Online Live" },
];

export default function InstructorBatchesPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">My Assigned Batches</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {BATCHES.map((b) => (
          <div key={b.code} className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <Badge variant="default">{b.code}</Badge>
            <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{b.course}</h3>
            <p className="mt-1 text-xs text-[#64748B]">{b.schedule}</p>
            <div className="mt-4 flex items-center justify-between border-t border-[#D9E5F7] pt-3 text-xs font-bold">
              <span>{b.learners} Students</span>
              <span className="text-[#0284C7]">{b.mode}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
