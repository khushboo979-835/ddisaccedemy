"use server";

import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { assignmentSubmissionSchema } from "@/lib/validations/schemas";

export async function submitAssignmentAction(payload: unknown) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Please sign in first." };
  }

  const parsed = assignmentSubmissionSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid submission URL",
    };
  }

  if (isDatabaseConfigured()) {
    try {
      await prisma.submission.create({
        data: {
          assignmentId: parsed.data.assignmentId,
          userId: session.user.id,
          submissionUrl: parsed.data.submissionUrl,
          notes: parsed.data.notes || null,
          status: "SUBMITTED",
        },
      });
    } catch (err) {
      console.error("Assignment submit error:", err);
    }
  }

  return { success: true, message: "Assignment submitted to mentor queue!" };
}

export async function updateStudentPublicProfileAction(payload: {
  bio: string;
  skills: string[];
  isPublic: boolean;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Unauthorized" };
  }

  if (isDatabaseConfigured()) {
    try {
      await prisma.studentProfile.updateMany({
        where: { userId: session.user.id },
        data: {
          bio: payload.bio,
          skills: payload.skills,
          isPublic: payload.isPublic,
        },
      });
    } catch (err) {
      console.error("Student profile update error:", err);
    }
  }

  return { success: true, message: "Public ID Pass profile updated!" };
}

export async function createSupportTicketAction(payload: {
  subject: string;
  category?: string;
  message: string;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: "Unauthorized" };
  }

  if (isDatabaseConfigured()) {
    try {
      await prisma.ticket.create({
        data: {
          userId: session.user.id,
          subject: payload.subject,
          category: payload.category || "GENERAL",
          message: payload.message,
          status: "OPEN",
        },
      });
    } catch (err) {
      console.error("Support ticket error:", err);
    }
  }

  return { success: true, message: "Support ticket submitted!" };
}

export async function markLessonCompletedAction(lessonId: string, completed: boolean) {
  const session = await auth();
  if (!session?.user?.id) return { success: false };

  if (isDatabaseConfigured()) {
    try {
      await prisma.lessonProgress.upsert({
        where: {
          userId_lessonId: { userId: session.user.id, lessonId },
        },
        update: { completed },
        create: {
          userId: session.user.id,
          lessonId,
          completed,
        },
      });
    } catch {
      // Ignore invalid ObjectId in demo mode
    }
  }
  return { success: true };
}
