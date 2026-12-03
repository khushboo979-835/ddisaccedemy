"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const REVENUE_DATA = [
  { month: "Jul", revenue: 420000, enrollments: 14 },
  { month: "Aug", revenue: 510000, enrollments: 18 },
  { month: "Sep", revenue: 640000, enrollments: 22 },
  { month: "Oct", revenue: 720000, enrollments: 25 },
  { month: "Nov", revenue: 890000, enrollments: 31 },
  { month: "Dec", revenue: 960000, enrollments: 34 },
];

const FUNNEL_DATA = [
  { stage: "Leads", count: 420 },
  { stage: "Contacted", count: 310 },
  { stage: "Demo", count: 145 },
  { stage: "Enrolled", count: 58 },
];

export function ChartsPanel() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
        <h3 className="text-base font-extrabold text-[#0F172A] mb-4">
          Monthly Fee Revenue (INR)
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D9E5F7" />
              <XAxis dataKey="month" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#0057E7"
                fill="#EAF2FF"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
        <h3 className="text-base font-extrabold text-[#0F172A] mb-4">
          Patna Lead Conversion Funnel
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={FUNNEL_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D9E5F7" />
              <XAxis dataKey="stage" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="count" fill="#0284C7" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
