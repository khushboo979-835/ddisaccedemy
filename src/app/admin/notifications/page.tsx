"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdminNotificationsPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Broadcast Email &amp; LMS Notifications</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Input required placeholder="Broadcast Title (e.g. Friday Placement Drive Reminder)" />
        <Textarea required placeholder="Message body for batch learners..." />
        {sent && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Broadcast delivered to selected cohorts!
          </p>
        )}
        <Button type="submit">
          <Send className="h-4 w-4" /> Send Broadcast
        </Button>
      </form>
    </div>
  );
}
