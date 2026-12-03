"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Loader2, ShieldCheck } from "lucide-react";
import type { CourseCardData } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export function EnrollCheckoutClient({ course }: { course: CourseCardData }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [batchMode, setBatchMode] = useState<"Offline Patna" | "Live Hybrid">("Offline Patna");
  const [planType, setPlanType] = useState<"FULL" | "EMI_3">("FULL");
  const [loading, setLoading] = useState(false);
  const [invoice, setInvoice] = useState<string | null>(null);
  const [error, setError] = useState("");

  const basePrice = course.discountPrice ?? course.price;
  const payable = planType === "EMI_3" ? Math.ceil(basePrice / 3) : basePrice;

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const orderRes = await fetch("/api/payments/razorpay/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: course.slug,
          name,
          email,
          phone,
          planType,
          batchMode,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setError(orderData.message || "Unable to create order");
        setLoading(false);
        return;
      }

      const verifyRes = await fetch("/api/payments/razorpay/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: orderData.orderId,
          paymentId: `pay_demo_${Date.now()}`,
          signature: "demo_sig",
          demoMode: orderData.demoMode,
          courseSlug: course.slug,
          email,
          name,
          amountInr: payable,
          planType,
        }),
      });
      const verifyData = await verifyRes.json();
      if (verifyData.success) {
        setInvoice(verifyData.invoiceNumber);
        setStep(3);
      } else {
        setError(verifyData.message || "Payment verification failed");
      }
    } catch {
      setError("Network error during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-7 rounded-[32px] border border-[#D9E5F7] bg-white p-7 sm:p-9 elevated-shadow">
        {/* Stepper */}
        <div className="mb-7 flex items-center gap-3 text-xs font-bold">
          <span className={`rounded-full px-3 py-1 ${step >= 1 ? "bg-[#0057E7] text-white" : "bg-[#EAF2FF]"}`}>
            1. Details
          </span>
          <span className="h-[2px] flex-1 bg-[#D9E5F7]" />
          <span className={`rounded-full px-3 py-1 ${step >= 2 ? "bg-[#0057E7] text-white" : "bg-[#EAF2FF] text-[#64748B]"}`}>
            2. Plan &amp; Pay
          </span>
          <span className="h-[2px] flex-1 bg-[#D9E5F7]" />
          <span className={`rounded-full px-3 py-1 ${step === 3 ? "bg-[#16A34A] text-white" : "bg-[#EAF2FF] text-[#64748B]"}`}>
            3. Confirmed
          </span>
        </div>

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-4"
          >
            <h2 className="text-xl font-extrabold text-[#0F172A]">Student Details</h2>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F172A]">Full Name</label>
              <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Aditya Kumar" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F172A]">Email Address</label>
              <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="aditya@example.com" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F172A]">Mobile / WhatsApp</label>
              <Input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="9876543210" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#0F172A]">Batch Mode</label>
              <Select
                value={batchMode}
                onChange={(e) => setBatchMode(e.target.value as "Offline Patna" | "Live Hybrid")}
              >
                <option value="Offline Patna">Offline Patna (Chitragupta Nagar Campus)</option>
                <option value="Live Hybrid">Live Interactive Hybrid</option>
              </Select>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Continue to Payment Plan
            </Button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-[#0F172A]">Select Fee Plan</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPlanType("FULL")}
                className={`rounded-2xl border p-4 text-left cursor-pointer ${
                  planType === "FULL" ? "border-[#0057E7] bg-[#EAF2FF]" : "border-[#D9E5F7]"
                }`}
              >
                <p className="text-xs font-bold text-[#003899]">One-Time Full Fee</p>
                <p className="font-stat mt-1 text-2xl font-extrabold text-[#0F172A]">
                  {formatCurrency(basePrice)}
                </p>
              </button>
              <button
                type="button"
                onClick={() => setPlanType("EMI_3")}
                className={`rounded-2xl border p-4 text-left cursor-pointer ${
                  planType === "EMI_3" ? "border-[#0057E7] bg-[#EAF2FF]" : "border-[#D9E5F7]"
                }`}
              >
                <p className="text-xs font-bold text-[#0284C7]">3-Month 0% Split EMI</p>
                <p className="font-stat mt-1 text-2xl font-extrabold text-[#0F172A]">
                  {formatCurrency(Math.ceil(basePrice / 3))}/mo
                </p>
              </button>
            </div>

            {error && <p className="text-xs font-bold text-red-600">{error}</p>}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button size="lg" className="flex-1" disabled={loading} onClick={handleCheckout}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
                Pay {formatCurrency(payable)} via Razorpay
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#16A34A]" />
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Welcome to DDIS Academy!
            </h2>
            <p className="text-sm text-[#475569]">
              Your seat in <strong>{course.title}</strong> ({batchMode}) is confirmed.
              Invoice Number: <strong className="font-stat">{invoice}</strong>
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link href="/student/dashboard">
                <Button>Open Student LMS</Button>
              </Link>
              <Link href="/courses">
                <Button variant="outline">Browse More Courses</Button>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Summary Card */}
      <aside className="lg:col-span-5 rounded-[32px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4">
        <Badge variant="default">{course.category}</Badge>
        <h3 className="text-xl font-extrabold text-[#0F172A]">{course.title}</h3>
        <p className="text-xs text-[#475569]">{course.duration} • {course.nextBatchDate}</p>
        <div className="border-t border-[#D9E5F7] pt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#475569]">Amount Payable Now</span>
          <span className="font-stat text-2xl font-extrabold text-[#0057E7]">
            {formatCurrency(payable)}
          </span>
        </div>
        <p className="flex items-center gap-2 text-xs text-[#64748B]">
          <ShieldCheck className="h-4 w-4 text-[#16A34A]" /> Secured by Razorpay UPI, Cards &amp; Netbanking
        </p>
      </aside>
    </div>
  );
}
