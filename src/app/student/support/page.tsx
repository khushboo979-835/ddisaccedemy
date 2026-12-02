"use client";

import { useState } from "react";
import { LifeBuoy, Send } from "lucide-react";
import { createSupportTicketAction } from "@/actions/lms-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function StudentSupportPage() {
  const [tickets, setTickets] = useState([
    { id: "TK-102", subject: "Need Semrush lab credentials", status: "RESOLVED" },
  ]);
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");

  return (
    <div className="max-w-3xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Student Support Desk</h2>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!subject.trim()) return;
          await createSupportTicketAction({
            subject: subject.trim(),
            message: msg.trim() || subject.trim(),
          });
          setTickets((p) => [
            { id: `TK-${103 + p.length}`, subject: subject.trim(), status: "OPEN" },
            ...p,
          ]);
          setSubject("");
          setMsg("");
        }}
        className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow space-y-3"
      >
        <p className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
          <LifeBuoy className="h-4 w-4 text-[#F97316]" /> Raise a New Ticket
        </p>
        <Input required placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <Textarea placeholder="Describe your doubt or LMS issue..." value={msg} onChange={(e) => setMsg(e.target.value)} />
        <Button type="submit">
          <Send className="h-4 w-4" /> Submit Ticket
        </Button>
      </form>

      <div className="space-y-3">
        {tickets.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-2xl border border-[#F1E4D6] bg-white p-4">
            <div>
              <p className="font-stat text-xs text-[#64748B]">{t.id}</p>
              <p className="font-bold text-[#0F172A]">{t.subject}</p>
            </div>
            <Badge variant={t.status === "RESOLVED" ? "success" : "warning"}>{t.status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
