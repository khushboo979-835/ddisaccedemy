"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import { registerUserAction } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await registerUserAction({ name, email, phone, password });
    setLoading(false);
    setStatus(res);
  };

  return (
    <div className="w-full max-w-md rounded-[32px] border border-[#D9E5F7] bg-white p-8 soft-shadow">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Create Student Account</h2>
      <p className="mt-1 text-sm text-[#475569]">
        Join DDIS Academy Patna and access free preview lessons &amp; resources.
      </p>

      {status?.success ? (
        <div className="mt-6 rounded-2xl bg-[#16A34A]/10 p-5 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#16A34A]" />
          <p className="mt-2 text-sm font-semibold text-[#0F172A]">{status.message}</p>
          <Link href="/login" className="mt-4 inline-block">
            <Button size="sm">Proceed to Login</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Full Name</label>
            <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Priya Kumari" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Email</label>
            <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="priya@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Mobile Number</label>
            <Input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9876543210" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Password</label>
            <Input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 characters" />
          </div>
          {status && !status.success && (
            <p className="text-xs font-semibold text-red-600">{status.message}</p>
          )}
          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
            Create Account
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-xs text-[#475569]">
        Already enrolled?{" "}
        <Link href="/login" className="font-bold text-[#0057E7]">
          Sign In
        </Link>
      </p>
    </div>
  );
}
