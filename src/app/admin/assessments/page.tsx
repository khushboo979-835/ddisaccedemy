import { Badge } from "@/components/ui/badge";

export default function AdminAssessmentsPage() {
  const list = [
    { title: "Local Patna SEO Audit", type: "Assignment", submissions: "24/28", avg: "89%" },
    { title: "Meta CAPI & Scaling Quiz", type: "Quiz", submissions: "27/28", avg: "84%" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Assignments &amp; Quizzes Overview</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((item) => (
          <div key={item.title} className="rounded-[26px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
            <Badge variant="violet">{item.type}</Badge>
            <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{item.title}</h3>
            <p className="mt-2 text-xs text-[#64748B]">
              Submissions: {item.submissions} • Avg Score: <strong className="text-[#16A34A]">{item.avg}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
