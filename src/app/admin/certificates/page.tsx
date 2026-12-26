"use client";

import { useState } from "react";
import { Award, CheckCircle2 } from "lucide-react";
import { issueCertificateAction } from "@/actions/admin-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminCertificatesPage() {
  const [studentEmail, setStudentEmail] = useState("student@ddisacademy.com");
  const [courseSlug, setCourseSlug] = useState("digital-marketing-master");
  const [certificateId, setCertificateId] = useState("DDIS-2026-099");
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Issue QR-Verified Certificate</h2>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const res = await issueCertificateAction({
            studentEmail,
            courseSlug,
            certificateId,
          });
          setStatus(res);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Input
          required
          type="email"
          placeholder="Student Email (e.g. student@ddisacademy.com)"
          value={studentEmail}
          onChange={(e) => setStudentEmail(e.target.value)}
        />
        <Input
          required
          placeholder="Course Slug (e.g. digital-marketing-master)"
          value={courseSlug}
          onChange={(e) => setCourseSlug(e.target.value)}
        />
        <Input
          required
          placeholder="Certificate ID"
          value={certificateId}
          onChange={(e) => setCertificateId(e.target.value)}
        />
        {status && (
          <p
            className={`flex items-center gap-1.5 text-xs font-bold ${
              status.success ? "text-[#16A34A]" : "text-red-600"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" /> {status.message}
          </p>
        )}
        <Button type="submit">
          <Award className="h-4 w-4" /> Issue Certificate
        </Button>
      </form>
    </div>
  );
}
