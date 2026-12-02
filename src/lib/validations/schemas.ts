import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Please enter a valid 10-digit phone number")
    .max(15),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  course: z.string().optional(),
  city: z.string().optional(),
  source: z.string().default("WEBSITE"),
  message: z.string().max(1000).optional(),
  preferredSlot: z.string().optional(),
  honeypot: z.string().max(0).optional(),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid mobile number is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const assignmentSubmissionSchema = z.object({
  assignmentId: z.string().min(1),
  submissionUrl: z.string().url("Please provide a valid Google Drive, GitHub, or Loom link"),
  notes: z.string().max(500).optional(),
});

export const enrollCheckoutSchema = z.object({
  courseSlug: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  planType: z.enum(["FULL", "EMI_3"]),
  batchMode: z.enum(["Offline Patna", "Live Hybrid"]),
});
