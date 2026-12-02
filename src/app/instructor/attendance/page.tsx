"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROSTER = ["Aditya Kumar", "Shreya Sharma", "Ritik Rajan", "Muskan Gupta", "Aman Prakash"];

export default function InstructorAttendancePage() {
  const [present, setPresent] = useState<Record<string, boolean>>({
    "Aditya Kumar": true,
    "Shreya Sharma": true,
    "Ritik Rajan": true,
    "Muskan Gupta": true,
    "Aman Prakash": false,
  });
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Bulk Mark Attendance (DDIS-PAT-26A)</h2>
      <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow space-y-3">
        {ROSTER.map((name) => (
          <label
            key={name}
            className="flex items-center justify-between rounded-2xl border border-[#F1E4D6] bg-[#FFFBF7] px-4 py-3 text-sm font-bold text-[#0F172A] cursor-pointer"
          >
            <span>{name}</span>
            <input
              type="checkbox"
              checked={Boolean(present[name])}
              onChange={(e) => setPresent((p) => ({ ...p, [name]: e.target.checked }))}
              className="h-4 w-4 accent-[#16A34A]"
            />
          </label>
        ))}

        {saved && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Today&apos;s attendance saved!
          </p>
        )}

        <Button onClick={() => setSaved(true)}>Save Attendance</Button>
      </div>
    </div>
  );
}
