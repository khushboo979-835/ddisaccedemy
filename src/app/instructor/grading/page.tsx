"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InstructorGradingPage() {
  const [subs, setSubs] = useState([
    { id: "s1", student: "Aditya Kumar", task: "Local SEO Audit Sheet", link: "https://docs.google.com/...", graded: false },
    { id: "s2", student: "Muskan Gupta", task: "Meta Ads Hook Deck", link: "https://figma.com/...", graded: false },
  ]);

  return (
    <div className="max-w-3xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Grade Student Assignments</h2>
      <div className="space-y-4">
        {subs.map((s) => (
          <div key={s.id} className="rounded-[26px] border border-[#F1E4D6] bg-white p-6 soft-shadow space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-[#0F172A]">{s.student}</p>
                <p className="text-xs text-[#64748B]">{s.task} • {s.link}</p>
              </div>
              {s.graded && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#16A34A]">
                  <CheckCircle2 className="h-4 w-4" /> Graded
                </span>
              )}
            </div>
            {!s.graded && (
              <div className="flex flex-col sm:flex-row gap-2">
                <Input placeholder="Marks (/100)" className="sm:w-32" defaultValue="92" />
                <Input placeholder="Mentor feedback..." defaultValue="Well-structured keyword clusters!" />
                <Button
                  size="sm"
                  onClick={() =>
                    setSubs((p) => p.map((x) => (x.id === s.id ? { ...x, graded: true } : x)))
                  }
                >
                  Save Grade
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
