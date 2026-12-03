import Link from "next/link";
import { Award, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CERTS = [
  {
    id: "DDIS-2026-001",
    course: "AI-Powered Digital Marketing Master Course",
    issued: "15 Nov 2026",
    grade: "A+",
  },
  {
    id: "DDIS-2026-002",
    course: "Google Ads & Meta Ads Performance Lab",
    issued: "28 Oct 2026",
    grade: "A+",
  },
];

export default function StudentCertificatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">My QR-Verified Certificates</h2>
        <p className="text-sm text-[#475569]">Share public verification links on LinkedIn and resumes.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {CERTS.map((c) => (
          <div key={c.id} className="rounded-[28px] border border-[#0057E7]/30 bg-white p-7 soft-shadow">
            <div className="flex items-center justify-between">
              <Badge variant="success">Verified • Grade {c.grade}</Badge>
              <Award className="h-6 w-6 text-[#0057E7]" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-[#0F172A]">{c.course}</h3>
            <p className="mt-1 font-stat text-xs text-[#64748B]">
              ID: {c.id} • Issued {c.issued}
            </p>
            <div className="mt-5 flex gap-2.5">
              <Link href={`/verify/${c.id}`}>
                <Button size="sm">
                  Verify Credential <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
