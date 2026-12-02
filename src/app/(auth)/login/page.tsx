"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { KeyRound, Loader2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DEMO_ROLES = [
  { label: "Student Demo", email: "student@ddisacademy.com", redirect: "/student/dashboard" },
  { label: "Instructor Demo", email: "instructor@ddisacademy.com", redirect: "/instructor/dashboard" },
  { label: "Admin Demo", email: "admin@ddisacademy.com", redirect: "/admin/dashboard" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const performLogin = async (loginEmail: string, loginPass: string, target?: string) => {
    setLoading(true);
    setError("");
    const res = await signIn("credentials", {
      email: loginEmail,
      password: loginPass,
      redirect: false,
    });
    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password. Try one of the demo accounts below.");
      return;
    }

    const destination =
      target ||
      (loginEmail.includes("admin")
        ? "/admin/dashboard"
        : loginEmail.includes("instructor")
        ? "/instructor/dashboard"
        : "/student/dashboard");

    window.location.assign(destination);
  };

  return (
    <div className="w-full max-w-md rounded-[32px] border border-[#F1E4D6] bg-white p-8 soft-shadow">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Sign in to DDIS LMS</h2>
        <p className="mt-1 text-sm text-[#475569]">
          Enter your credentials or use a 1-click demo portal login.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          performLogin(email, password);
        }}
        className="space-y-4"
      >
        <div>
          <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Email</label>
          <Input
            type="email"
            required
            placeholder="you@ddisacademy.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label className="text-xs font-semibold text-[#0F172A]">Password</label>
            <Link href="/forgot-password" className="text-xs font-semibold text-[#F97316]">
              Forgot?
            </Link>
          </div>
          <Input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <Button type="submit" disabled={loading} className="w-full" size="lg">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          Sign In
        </Button>
      </form>

      {/* Demo Quick Logins */}
      <div className="mt-6 rounded-2xl border border-[#F1E4D6] bg-[#FFFBF7] p-4">
        <p className="flex items-center gap-1.5 text-xs font-bold text-[#C2410C]">
          <KeyRound className="h-3.5 w-3.5" /> Quick Demo Access (Password@123)
        </p>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {DEMO_ROLES.map((d) => (
            <button
              key={d.email}
              type="button"
              onClick={() => performLogin(d.email, "Password@123", d.redirect)}
              className="rounded-xl border border-[#F1E4D6] bg-white px-2 py-2 text-[11px] font-bold text-[#0F172A] hover:border-[#F97316] hover:text-[#F97316] transition-colors cursor-pointer"
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#475569]">
        New to DDIS Academy?{" "}
        <Link href="/register" className="font-bold text-[#F97316]">
          Create Student Account
        </Link>
      </p>
    </div>
  );
}
