"use client";

import { useState } from "react";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const JOBS = [
  {
    id: "j1",
    company: "Schbang",
    role: "Performance Marketing Executive",
    location: "Patna / Hybrid",
    salary: "₹4.8 – ₹6.0 LPA",
    skills: ["Google Ads", "Meta Ads", "GA4"],
  },
  {
    id: "j2",
    company: "PhysicsWallah",
    role: "SEO & Growth Associate",
    location: "Noida / Remote",
    salary: "₹5.0 – ₹6.5 LPA",
    skills: ["Technical SEO", "Semrush", "AI Content"],
  },
  {
    id: "j3",
    company: "PatnaMart Digital",
    role: "Social Media & Reels Strategist",
    location: "Chitragupta Nagar, Patna",
    salary: "₹3.6 – ₹4.5 LPA",
    skills: ["Instagram", "Canva AI", "CapCut"],
  },
];

export default function StudentPlacementHubPage() {
  const [applied, setApplied] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Placement Job Board</h2>
        <p className="text-sm text-[#475569]">Apply directly with your verified DDIS Student ID Pass &amp; resume.</p>
      </div>

      <div className="space-y-4">
        {JOBS.map((job) => {
          const isApplied = applied.includes(job.id);
          return (
            <div
              key={job.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow"
            >
              <div>
                <p className="text-xs font-bold uppercase text-[#1D4ED8]">{job.company}</p>
                <h3 className="mt-1 text-lg font-bold text-[#0F172A] flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#0057E7]" /> {job.role}
                </h3>
                <p className="mt-1 text-xs text-[#64748B] flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" /> {job.location} •{" "}
                  <span className="font-stat font-bold text-[#16A34A]">{job.salary}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.skills.map((s) => (
                    <Badge key={s} variant="outline">{s}</Badge>
                  ))}
                </div>
              </div>

              <Button
                variant={isApplied ? "teal" : "default"}
                disabled={isApplied}
                onClick={() => setApplied((p) => [...p, job.id])}
              >
                {isApplied ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Applied
                  </>
                ) : (
                  "1-Click Apply"
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
