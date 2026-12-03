"use server";

import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { leadSchema } from "@/lib/validations/schemas";
import { sendTransactionalEmail } from "@/lib/notifications";

export interface LeadActionState {
  success: boolean;
  message: string;
}

export async function submitLeadAction(
  payload: unknown
): Promise<LeadActionState> {
  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check your details.",
    };
  }

  const data = parsed.data;
  if (data.honeypot && data.honeypot.length > 0) {
    return { success: true, message: "Thank you! Our Patna counsellor will reach out." };
  }

  if (isDatabaseConfigured()) {
    try {
      await prisma.lead.create({
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          course: data.course || "AI & Digital Marketing Master",
          city: data.city || "Patna",
          source: data.source || "WEBSITE",
          message: data.message || null,
          preferredSlot: data.preferredSlot || null,
          status: data.source === "DEMO_BOOKING" ? "DEMO_BOOKED" : "NEW",
        },
      });
    } catch (err) {
      console.error("Failed to save lead to MongoDB:", err);
    }
  }

  if (data.email) {
    await sendTransactionalEmail({
      to: data.email,
      subject: "Your DDIS Academy Patna Counselling & Demo Request",
      html: `<p>Hi ${data.name},</p><p>Thank you for connecting with DDIS Academy, Chitragupta Nagar, Patna! Our career counsellor will call you on ${data.phone} shortly.</p>`,
    });
  }

  return {
    success: true,
    message:
      "Request received! Our Patna academic counsellor will call you within 15 minutes.",
  };
}
