import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendTransactionalEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!resend) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "DDIS Academy <digitaldeveloperinfinitysoluti@gmail.com>",
      to,
      subject,
      html,
    });
    return { sent: true };
  } catch (error) {
    console.error("Resend email error:", error);
    return { sent: false };
  }
}
