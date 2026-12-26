import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .transform((val) => val.replace(/[\s\-().]/g, ""))
  .refine((val) => /^\+?\d{10,14}$/.test(val), {
    message: "Please enter a valid 10-digit mobile number",
  });

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: phoneSchema,
  email: z.string().trim().email("Invalid email address").optional().or(z.literal("")),
  course: z.string().trim().optional(),
  city: z.string().trim().optional(),
  source: z.string().trim().default("WEBSITE"),
  message: z.string().trim().max(1000).optional(),
  preferredSlot: z.string().trim().optional(),
  honeypot: z.string().max(0).optional(),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: phoneSchema,
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const assignmentSubmissionSchema = z.object({
  assignmentId: z.string().min(1),
  submissionUrl: z
    .string()
    .trim()
    .url("Please provide a valid Google Drive, GitHub, or Loom link"),
  notes: z.string().trim().max(500).optional(),
});

export const enrollCheckoutSchema = z.object({
  courseSlug: z.string().trim().min(1),
  name: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email is required"),
  phone: phoneSchema,
  planType: z.enum(["FULL", "EMI_3"]),
  batchMode: z.enum(["Offline Patna", "Live Hybrid"]),
});
