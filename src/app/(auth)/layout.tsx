import Link from "next/link";
import { CheckCircle2, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2 bg-[#FFFBF7]">
      {/* Left Brand Story Panel */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#FFF3E8] via-[#FFFBF7] to-[#F0FDFA] p-12 border-r border-[#F1E4D6]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F97316] text-white font-extrabold text-lg">
            D
          </div>
          <div>
            <span className="block text-base font-extrabold text-[#0F172A]">
              {siteConfig.name}
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
              Patna LMS Portal
            </span>
          </div>
        </Link>

        <div className="max-w-md space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#F97316] border border-[#F1E4D6] soft-shadow">
            <Sparkles className="h-3.5 w-3.5" /> AI-Powered Learning Workspace
          </div>
          <h1 className="text-4xl font-extrabold leading-tight text-[#0F172A]">
            Learn, Launch Live Campaigns &amp; Get Placed.
          </h1>
          <p className="text-sm leading-relaxed text-[#475569]">
            Access HD lesson recordings, live Patna batch schedules, graded
            assignments, timed quizzes, QR-verifiable certificates, and our
            placement job board.
          </p>
          <ul className="space-y-3 text-sm font-medium text-[#0F172A]">
            {[
              "24/7 Course Player with Progress Tracking",
              "Direct Mentor Feedback on Live Ad Projects",
              "Exclusive Patna & Pan-India Placement Drives",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-[#64748B]">
          {siteConfig.address.full} • {siteConfig.phone}
        </p>
      </div>

      {/* Right Auth Form Panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">{children}</div>
    </div>
  );
}
