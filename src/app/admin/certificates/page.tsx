"use client";

import { useState } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminCertificatesPage() {
  const [issued, setIssued] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Issue QR-Verified Certificate</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setIssued(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Input required placeholder="Student Email (e.g. student@ddisacademy.com)" />
        <Input required placeholder="Course Title" defaultValue="AI-Powered Digital Marketing Master Course" />
        <Input required placeholder="Certificate ID" defaultValue="DDIS-2026-099" />
        {issued && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Certificate issued &amp; live at /verify/DDIS-2026-099!
          </p>
        )}
        <Button type="submit">
          <Award className="h-4 w-4" /> Issue Certificate
        </Button>
      </form>
    </div>
  );
}
