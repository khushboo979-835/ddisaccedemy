import { NextRequest, NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { sendTransactionalEmail } from "@/lib/notifications";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { orderId, paymentId, signature, demoMode, courseSlug, email, name, amountInr, planType } = body;

  if (!demoMode) {
    const valid = verifyRazorpaySignature({ orderId, paymentId, signature });
    if (!valid) {
      return NextResponse.json(
        { success: false, message: "Invalid Razorpay signature" },
        { status: 400 }
      );
    }
  }

  const invoiceNumber = `INV-DDIS-${Date.now().toString().slice(-6)}`;

  if (isDatabaseConfigured() && email) {
    try {
      const user = await prisma.user.findUnique({ where: { email: String(email).toLowerCase() } });
      if (user) {
        const payment = await prisma.payment.create({
          data: {
            userId: user.id,
            courseSlug: String(courseSlug || "digital-marketing-master"),
            amount: Number(amountInr || 32500),
            planType: String(planType || "FULL"),
            razorpayOrderId: String(orderId || ""),
            razorpayPaymentId: String(paymentId || "demo_paid"),
            status: "PAID",
          },
        });
        await prisma.invoice.create({
          data: { paymentId: payment.id, invoiceNumber },
        });
      }
    } catch (err) {
      console.error("DB payment persist error:", err);
    }
  }

  if (email) {
    await sendTransactionalEmail({
      to: email,
      subject: `Enrollment Confirmed — ${invoiceNumber} | DDIS Academy Patna`,
      html: `<p>Hi ${name || "Learner"},</p><p>Your enrollment for <strong>${courseSlug}</strong> is confirmed. Invoice: <strong>${invoiceNumber}</strong>.</p>`,
    });
  }

  return NextResponse.json({
    success: true,
    invoiceNumber,
    message: "Payment verified and LMS seat confirmed!",
  });
}
