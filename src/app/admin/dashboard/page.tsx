import { Briefcase, IndianRupee, TrendingUp, Users } from "lucide-react";
import { ChartsPanel } from "@/components/admin/ChartsPanel";

export default function AdminDashboardPage() {
  const kpis = [
    { label: "Monthly Revenue", val: "₹9,60,000", delta: "+18% MoM", icon: IndianRupee },
    { label: "New Leads (30d)", val: "420", delta: "145 Demo Booked", icon: TrendingUp },
    { label: "Active Students", val: "312", delta: "92% Avg Attendance", icon: Users },
    { label: "Placements YTD", val: "148", delta: "₹5.4 LPA Avg", icon: Briefcase },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="rounded-3xl border border-[#D9E5F7] bg-white p-5 soft-shadow">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[#64748B]">{k.label}</span>
                <Icon className="h-5 w-5 text-[#0057E7]" />
              </div>
              <p className="font-stat mt-2 text-2xl font-extrabold text-[#0F172A]">{k.val}</p>
              <p className="mt-1 text-xs font-semibold text-[#16A34A]">{k.delta}</p>
            </div>
          );
        })}
      </div>

      <ChartsPanel />

      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
        <h3 className="text-base font-extrabold text-[#0F172A] mb-3">Recent Audit Activity</h3>
        <ul className="space-y-2 text-xs text-[#475569]">
          <li>• Admin issued certificate <strong>DDIS-2026-001</strong> to Aditya Kumar</li>
          <li>• Placement Cell marked <strong>Srishti Verma</strong> as Placed @ Meesho (₹6.5 LPA)</li>
          <li>• Counsellor moved lead <strong>Rohan Mishra</strong> to DEMO_BOOKED</li>
        </ul>
      </div>
    </div>
  );
}
