"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { updateLeadStatusAction } from "@/actions/admin-actions";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { LeadStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";

const STAGES = ["NEW", "CONTACTED", "DEMO_BOOKED", "ENROLLED", "LOST"] as const;

const INITIAL_LEADS = [
  { id: "l1", name: "Rohan Mishra", phone: "9876500112", course: "Digital Marketing Master", source: "HOME_DEMO_FORM", stage: "DEMO_BOOKED" },
  { id: "l2", name: "Anjali Singh", phone: "9876500113", course: "AI for Marketers", source: "SEO_ai-course-in-patna", stage: "NEW" },
  { id: "l3", name: "Vivek Raj", phone: "9876500114", course: "Elite Career Program", source: "BROCHURE_DOWNLOAD", stage: "CONTACTED" },
  { id: "l4", name: "Nisha Kumari", phone: "9876500115", course: "SEO Mastery", source: "WEBSITE", stage: "ENROLLED" },
];

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState(INITIAL_LEADS);

  const moveStage = async (id: string, next: LeadStatus) => {
    setLeads((p) => p.map((l) => (l.id === id ? { ...l, stage: next } : l)));
    try {
      await updateLeadStatusAction(id, next);
    } catch {
      // Keep UI responsive in demo mode
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Leads &amp; Counselling CRM</h2>
        <p className="text-sm text-[#475569]">Move leads across pipeline stages or launch 1-click WhatsApp follow-ups.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.stage === stage);
          return (
            <div key={stage} className="rounded-3xl border border-[#D9E5F7] bg-white p-4 soft-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-[#0F172A]">{stage.replace("_", " ")}</span>
                <Badge variant="default">{stageLeads.length}</Badge>
              </div>
              <div className="space-y-3">
                {stageLeads.map((lead) => (
                  <div key={lead.id} className="rounded-2xl border border-[#D9E5F7] bg-[#F8FAFF] p-3 space-y-2">
                    <p className="text-sm font-bold text-[#0F172A]">{lead.name}</p>
                    <p className="text-[11px] text-[#64748B]">{lead.course}</p>
                    <p className="font-stat text-xs font-semibold text-[#0F172A]">{lead.phone}</p>
                    <Select
                      value={lead.stage}
                      onChange={(e) => moveStage(lead.id, e.target.value as LeadStatus)}
                      className="h-8 text-[11px]"
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Select>
                    <a
                      href={getWhatsAppUrl(`Hi ${lead.name}, following up from DDIS Academy Patna regarding ${lead.course}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-[#16A34A] py-1.5 text-[11px] font-bold text-white"
                    >
                      <MessageCircle className="h-3 w-3" /> WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
