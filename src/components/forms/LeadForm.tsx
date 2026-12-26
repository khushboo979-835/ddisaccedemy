"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { submitLeadAction } from "@/actions/lead-actions";
import { getWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface LeadFormProps {
  source?: string;
  defaultCourse?: string;
  showSlotPicker?: boolean;
  compact?: boolean;
  ctaLabel?: string;
}

export function LeadForm({
  source = "WEBSITE",
  defaultCourse = "AI-Powered Digital Marketing Master",
  showSlotPicker = false,
  compact = false,
  ctaLabel = "Book Free Demo & Counselling",
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(defaultCourse);
  const [preferredSlot, setPreferredSlot] = useState(
    "Tomorrow • 11:00 AM (Chitragupta Nagar Campus)"
  );
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prog = new URLSearchParams(window.location.search).get("program");
    if (prog === "elite") setCourse("Elite Career Program (6 Months)");
    if (prog === "master") setCourse("Master AI Leadership Track (9 Months)");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await submitLeadAction({
        name,
        phone,
        email,
        course,
        source,
        preferredSlot: showSlotPicker ? preferredSlot : undefined,
        honeypot,
      });

      setResult(res);

      if (res.success) {
        setName("");
        setPhone("");
        setEmail("");
      }
    } catch {
      setResult({
        success: false,
        message: "Network error submitting form. Please call +91 75440 65425 or try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (result?.success) {
    return (
      <div className="rounded-3xl border border-[#16A34A]/30 bg-[#16A34A]/5 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#16A34A]" />
        <h3 className="mt-3 text-lg font-bold text-[#0F172A]">You&apos;re Booked!</h3>
        <p className="mt-1 text-sm text-[#475569]">{result.message}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <a
            href={getWhatsAppUrl(`Hi DDIS Academy! I just submitted a request for ${course}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="rounded-2xl border border-[#D9E5F7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      {/* Honeypot */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-3.5"}>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
            Full Name *
          </label>
          <Input
            required
            placeholder="e.g. Rohan Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
            WhatsApp / Mobile Number *
          </label>
          <Input
            required
            type="tel"
            placeholder="e.g. 9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-3.5"}>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
            Email Address
          </label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
            Interested Course / Program
          </label>
          <Select value={course} onChange={(e) => setCourse(e.target.value)}>
            <option>AI-Powered Digital Marketing Master</option>
            <option>Elite Career Program (6 Months)</option>
            <option>Master AI Leadership Track (9 Months)</option>
            <option>Generative AI &amp; Marketing Automation</option>
            <option>SEO &amp; GMB Mastery</option>
            <option>Google &amp; Meta Ads Performance</option>
            <option>Graphic Design &amp; AI Visuals</option>
          </Select>
        </div>
      </div>

      {showSlotPicker && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
            Preferred Demo Slot
          </label>
          <Select value={preferredSlot} onChange={(e) => setPreferredSlot(e.target.value)}>
            <option>Tomorrow • 11:00 AM (Chitragupta Nagar Campus)</option>
            <option>Tomorrow • 4:00 PM (Live Zoom Hybrid)</option>
            <option>This Saturday • 11:00 AM (Weekend Workshop)</option>
            <option>Evening • 6:30 PM (Working Professionals)</option>
          </Select>
        </div>
      )}

      {result && !result.success && (
        <p className="text-xs font-semibold text-red-600">{result.message}</p>
      )}

      <Button type="submit" disabled={loading} className="w-full" size="lg">
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> {ctaLabel}
          </>
        )}
      </Button>

      <p className="text-center text-[11px] text-[#64748B]">
        Zero spam. Instant syllabus brochure + free career roadmap call.
      </p>
    </form>
  );
}
