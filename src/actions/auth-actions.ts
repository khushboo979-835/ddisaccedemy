"use server";

import bcrypt from "bcryptjs";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/schemas";

export async function registerUserAction(payload: unknown) {
  const parsed = registerSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid registration details",
    };
  }

  const { name, email, phone, password } = parsed.data;
  const cleanEmail = email.toLowerCase().trim();

  if (!isDatabaseConfigured()) {
    return {
      success: true,
      message:
        "Preview mode: Registration validated. Please configure MongoDB DATABASE_URL to persist new accounts, or sign in with demo credentials.",
    };
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email: cleanEmail } });
    if (existing) {
      return { success: false, message: "An account with this email already exists." };
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email: cleanEmail,
        phone,
        passwordHash,
        role: "STUDENT",
      },
    });

    await prisma.studentProfile.create({
      data: {
        userId: user.id,
        slug: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${user.id.slice(-4)}`,
        batchCode: "DDIS-PAT-NEW",
        skills: ["Digital Marketing", "AI Basics"],
      },
    });

    return {
      success: true,
      message: "Account created successfully! You can now sign in.",
    };
  } catch (error) {
    console.error("Registration error:", error);
    return { success: false, message: "Unable to create account right now." };
  }
}
