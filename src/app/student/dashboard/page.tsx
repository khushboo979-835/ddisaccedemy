import Link from "next/link";
import { Award, Calendar, CheckCircle2, Flame, PlayCircle, Trophy } from "lucide-react";
import { ProgressRing } from "@/components/lms/ProgressRing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-[#D9E5F7] bg-white p-5 soft-shadow flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-[#64748B]">Overall Progress</p>
            <p className="font-stat mt-1 text-2xl font-extrabold text-[#0F172A]">68%</p>
            <p className="text-xs text-[#0284C7] font-semibold">24/35 Lessons Done</p>
          </div>
          <ProgressRing percent={68} />
        </div>

        <div className="rounded-3xl border border-[#D9E5F7] bg-white p-5 soft-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#64748B]">Learning Streak</span>
            <Flame className="h-5 w-5 text-[#0057E7]" />
          </div>
          <p className="font-stat mt-2 text-2xl font-extrabold text-[#0F172A]">14 Days</p>
          <p className="text-xs text-[#16A34A] font-semibold">Top 5% in Batch DDIS-PAT-26A</p>
        </div>

        <div className="rounded-3xl border border-[#D9E5F7] bg-white p-5 soft-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#64748B]">Attendance</span>
            <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          </div>
          <p className="font-stat mt-2 text-2xl font-extrabold text-[#0F172A]">92%</p>
          <p className="text-xs text-[#475569]">Eligible for Placement Drives</p>
        </div>

        <div className="rounded-3xl border border-[#D9E5F7] bg-[#EAF2FF] p-5 soft-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#003899]">Cohort Rank</span>
            <Trophy className="h-5 w-5 text-[#0057E7]" />
          </div>
          <p className="font-stat mt-2 text-2xl font-extrabold text-[#0F172A]">#3 / 28</p>
          <p className="text-xs text-[#003899] font-semibold">1,240 XP Points</p>
        </div>
      </div>

      {/* Continue Learning + Next Live Class */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
          <div className="flex items-center justify-between">
            <Badge variant="primary">Continue Learning</Badge>
            <span className="text-xs font-semibold text-[#64748B]">Batch DDIS-PAT-26A</span>
          </div>
          <h2 className="mt-3 text-xl font-extrabold text-[#0F172A]">
            AI-Powered Digital Marketing Master Course
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Up Next: Module 4 • Meta Pixel, CAPI &amp; ROAS Scaling (55 min)
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/student/courses/digital-marketing-master">
              <Button>
                <PlayCircle className="h-4 w-4" /> Resume Course Player
              </Button>
            </Link>
            <Link href="/student/assignments">
              <Button variant="outline">2 Assignments Due</Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#1D4ED8]">
            <Calendar className="h-4 w-4" /> Next Live Session
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-[#0F172A]">
            Live Google Ads Search Bidding Lab
          </h3>
          <p className="mt-1 text-sm text-[#475569]">
            Today • 5:00 PM IST • Chitragupta Nagar Lab + Zoom
          </p>
          <p className="mt-2 text-xs font-semibold text-[#0284C7]">
            Mentor: Vikramaditya Roy
          </p>
          <Link href="/student/live-classes" className="mt-4 inline-block">
            <Button size="sm" variant="teal">Join Live Class Room</Button>
          </Link>
        </div>
      </div>

      {/* Announcements + Leaderboard */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
          <h3 className="text-base font-extrabold text-[#0F172A]">
            Campus &amp; Placement Announcements
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="rounded-2xl bg-[#F8FAFF] border border-[#D9E5F7] p-3.5">
              <p className="font-bold text-[#0F172A]">Patna Placement Drive on Friday</p>
              <p className="text-xs text-[#475569]">
                Submit updated public ID Pass &amp; resume inside Placement Hub before Thursday 6 PM.
              </p>
            </li>
            <li className="rounded-2xl bg-[#F8FAFF] border border-[#D9E5F7] p-3.5">
              <p className="font-bold text-[#0F172A]">AI Prompt Hackathon Results Out</p>
              <p className="text-xs text-[#475569]">
                Congratulations to top 5 teams winning bonus ad-budget credits!
              </p>
            </li>
          </ul>
        </div>

        <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
          <h3 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
            <Award className="h-4 w-4 text-[#0057E7]" /> Cohort Leaderboard
          </h3>
          <div className="mt-4 space-y-2.5 text-sm">
            {[
              { rank: "#1", name: "Shreya Sharma", xp: "1,420 XP" },
              { rank: "#2", name: "Ritik Rajan", xp: "1,310 XP" },
              { rank: "#3", name: "Aditya Kumar (You)", xp: "1,240 XP" },
            ].map((row) => (
              <div
                key={row.rank}
                className="flex items-center justify-between rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] px-4 py-2.5"
              >
                <span className="font-bold text-[#0F172A]">
                  <span className="font-stat text-[#0057E7] mr-2">{row.rank}</span>
                  {row.name}
                </span>
                <span className="font-stat text-xs font-bold text-[#0284C7]">{row.xp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
