import Link from "next/link";
import { Calendar, CheckCircle2, ClipboardCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InstructorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Active Batches", val: "3", icon: Users },
          { label: "Total Learners", val: "78", icon: CheckCircle2 },
          { label: "Pending Reviews", val: "12", icon: ClipboardCheck },
          { label: "Today's Live Class", val: "5:00 PM", icon: Calendar },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-3xl border border-[#F1E4D6] bg-white p-5 soft-shadow">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#64748B]">{kpi.label}</span>
                <Icon className="h-5 w-5 text-[#F97316]" />
              </div>
              <p className="font-stat mt-2 text-2xl font-extrabold text-[#0F172A]">{kpi.val}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow space-y-4">
          <h2 className="text-lg font-extrabold text-[#0F172A]">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/instructor/attendance"><Button size="sm">Mark Batch Attendance</Button></Link>
            <Link href="/instructor/grading"><Button size="sm" variant="outline">Grade Submissions (12)</Button></Link>
            <Link href="/instructor/lessons"><Button size="sm" variant="teal">Upload New Lesson</Button></Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow">
          <h2 className="text-lg font-extrabold text-[#0F172A]">Cohort Health</h2>
          <p className="mt-2 text-sm text-[#475569]">
            Batch <strong>DDIS-PAT-26A</strong> has 92% average attendance and 88% assignment completion.
          </p>
        </div>
      </div>
    </div>
  );
}
