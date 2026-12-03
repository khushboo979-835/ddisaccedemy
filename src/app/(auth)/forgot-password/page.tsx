"use client";

import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="w-full max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-8 soft-shadow">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Reset Password</h2>
      <p className="mt-1 text-sm text-[#475569]">
        Enter your registered email and we&apos;ll send a reset link.
      </p>

      {sent ? (
        <div className="mt-6 rounded-2xl bg-[#EAF2FF] p-5 text-center">
          <MailCheck className="mx-auto h-9 w-9 text-[#0057E7]" />
          <p className="mt-2 text-sm font-semibold text-[#0F172A]">
            If an account exists for {email}, a reset link has been sent.
          </p>
          <Link href="/reset-password" className="mt-3 inline-block text-xs font-bold text-[#0057E7]">
            Open Reset Form →
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-6 space-y-4"
        >
          <Input
            type="email"
            required
            placeholder="you@ddisacademy.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" className="w-full" size="lg">
            Send Reset Link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-xs text-[#475569]">
        <Link href="/login" className="font-bold text-[#0057E7]">
          ← Back to Sign In
        </Link>
      </p>
    </div>
  );
}
