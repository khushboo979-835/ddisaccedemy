import { NextRequest, NextResponse } from "next/server";
import { getCourseBySlug } from "@/lib/data-service";
import { getRazorpayClient } from "@/lib/razorpay";
import { enrollCheckoutSchema } from "@/lib/validations/schemas";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = enrollCheckoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: parsed.error.issues[0]?.message || "Invalid request" },
      { status: 400 }
    );
  }

  const course = await getCourseBySlug(parsed.data.courseSlug);
  if (!course) {
    return NextResponse.json({ success: false, message: "Course not found" }, { status: 404 });
  }

  const basePrice = course.discountPrice ?? course.price;
  const payableInr =
    parsed.data.planType === "EMI_3" ? Math.ceil(basePrice / 3) : basePrice;
  const amountPaise = payableInr * 100;

  const client = getRazorpayClient();
  if (!client) {
    return NextResponse.json({
      success: true,
      demoMode: true,
      orderId: `order_demo_${Date.now()}`,
      amount: amountPaise,
      currency: "INR",
      payableInr,
    });
  }

  const order = await client.orders.create({
    amount: amountPaise,
    currency: "INR",
    receipt: `ddis_${course.slug}_${Date.now()}`,
    notes: {
      courseSlug: course.slug,
      studentEmail: parsed.data.email,
      planType: parsed.data.planType,
    },
  });

  return NextResponse.json({
    success: true,
    demoMode: false,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    payableInr,
  });
}
