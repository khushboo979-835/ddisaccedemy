"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="w-full max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-8 soft-shadow">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Set New Password</h2>
      <p className="mt-1 text-sm text-[#475569]">Choose a strong password for your DDIS LMS account.</p>

      {done ? (
        <div className="mt-6 rounded-2xl bg-[#16A34A]/10 p-5 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#16A34A]" />
          <p className="mt-2 text-sm font-semibold text-[#0F172A]">Password updated!</p>
          <Link href="/login" className="mt-4 inline-block">
            <Button size="sm">Sign In Now</Button>
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setError("");
            if (password.length < 8) {
              setError("Password must be at least 8 characters.");
              return;
            }
            if (password !== confirm) {
              setError("Passwords do not match.");
              return;
            }
            setDone(true);
          }}
          className="mt-6 space-y-4"
        >
          <Input
            type="password"
            required
            minLength={8}
            placeholder="New password (min 8 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            type="password"
            required
            minLength={8}
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
          <Button type="submit" className="w-full" size="lg">
            Update Password
          </Button>
        </form>
      )}
    </div>
  );
}
