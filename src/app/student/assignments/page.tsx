"use client";

import { useState } from "react";
import { CheckCircle2, FileCheck2, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AssignmentItem {
  id: string;
  title: string;
  due: string;
  status: "DUE" | "SUBMITTED" | "GRADED";
  grade?: string;
  feedback?: string;
  submittedLink?: string;
}

const INITIAL: AssignmentItem[] = [
  {
    id: "a1",
    title: "Local Patna GMB & 20-Keyword Intent Sheet",
    due: "Due in 2 days",
    status: "DUE",
  },
  {
    id: "a2",
    title: "Meta Ads 3-Angle Creative Hook Deck",
    due: "Submitted Oct 20",
    status: "GRADED",
    grade: "94/100",
    feedback: "Strong thumbstop hooks and clean audience exclusions.",
  },
];

export default function StudentAssignmentsPage() {
  const [items, setItems] = useState(INITIAL);
  const [links, setLinks] = useState<Record<string, string>>({});

  const submitWork = (id: string) => {
    const url = links[id];
    if (!url) return;
    setItems((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "SUBMITTED", submittedLink: url } : a
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Assignments &amp; Grades</h2>
        <p className="text-sm text-[#475569]">Submit Google Sheets, Loom videos, or Figma links for mentor review.</p>
      </div>

      <div className="space-y-4">
        {items.map((a) => (
          <div
            key={a.id}
            className="rounded-[26px] border border-[#F1E4D6] bg-white p-6 soft-shadow"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-5 w-5 text-[#F97316]" />
                <h3 className="text-lg font-bold text-[#0F172A]">{a.title}</h3>
              </div>
              <Badge variant={a.status === "GRADED" ? "success" : a.status === "SUBMITTED" ? "teal" : "warning"}>
                {a.status} {a.grade ? `• ${a.grade}` : ""}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-[#64748B]">{a.due}</p>

            {a.feedback && (
              <p className="mt-3 rounded-2xl bg-[#16A34A]/10 p-3 text-xs font-medium text-[#15803D]">
                Mentor Feedback: {a.feedback}
              </p>
            )}

            {a.status === "DUE" && (
              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <Input
                  type="url"
                  placeholder="Paste Google Drive / Loom / Notion URL..."
                  value={links[a.id] || ""}
                  onChange={(e) => setLinks((p) => ({ ...p, [a.id]: e.target.value }))}
                />
                <Button onClick={() => submitWork(a.id)}>
                  <Send className="h-4 w-4" /> Submit
                </Button>
              </div>
            )}

            {a.status === "SUBMITTED" && (
              <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#14B8A6]">
                <CheckCircle2 className="h-4 w-4" /> Submitted: {a.submittedLink}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
