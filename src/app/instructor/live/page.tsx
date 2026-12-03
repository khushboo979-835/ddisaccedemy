"use client";

import { useState } from "react";
import { CalendarPlus, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InstructorLivePage() {
  const [scheduled, setScheduled] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Live Class Scheduler</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setScheduled(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Input required placeholder="Session Topic (e.g. Live Google Ads Audit)" />
        <Input required type="datetime-local" />
        <Input required type="url" placeholder="Zoom / Google Meet Link" />
        {scheduled && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Live session scheduled &amp; batch reminders queued!
          </p>
        )}
        <Button type="submit">
          <CalendarPlus className="h-4 w-4" /> Schedule &amp; Notify Batch
        </Button>
      </form>
    </div>
  );
}
