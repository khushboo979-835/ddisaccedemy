"use server";

import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import type { LeadStatus, UserRole } from "@/types";
import { slugify } from "@/lib/utils";

async function requireAdmin() {
  const session = await auth();
  const role = (session?.user as { role?: UserRole } | undefined)?.role;
  if (!session?.user?.id || !["ADMIN", "SUPER_ADMIN"].includes(role || "")) {
    throw new Error("Forbidden: Admin access required");
  }
  return session.user.id;
}

export async function updateLeadStatusAction(leadId: string, status: LeadStatus) {
  const actorId = await requireAdmin();
  if (isDatabaseConfigured()) {
    try {
      await prisma.lead.update({
        where: { id: leadId },
        data: { status },
      });
      await prisma.auditLog.create({
        data: {
          userId: actorId,
          action: "UPDATE_LEAD_STATUS",
          entity: "Lead",
          entityId: leadId,
          details: `Moved lead to ${status}`,
        },
      });
    } catch (err) {
      console.error("Update lead status error:", err);
    }
  }
  return { success: true };
}

export async function publishBlogArticleAction(payload: {
  title: string;
  content: string;
  excerpt?: string;
  categoryName?: string;
}) {
  const actorId = await requireAdmin();
  const slug = slugify(payload.title);

  if (isDatabaseConfigured()) {
    try {
      const catSlug = slugify(payload.categoryName || "Career Guide");
      const category = await prisma.blogCategory.upsert({
        where: { slug: catSlug },
        update: {},
        create: { slug: catSlug, name: payload.categoryName || "Career Guide" },
      });
      const post = await prisma.blogPost.upsert({
        where: { slug },
        update: { title: payload.title, content: payload.content },
        create: {
          slug,
          title: payload.title,
          excerpt: payload.excerpt || payload.title,
          content: payload.content,
          authorName: "DDIS Editorial",
          categoryId: category.id,
          tags: ["Patna", "Digital Marketing"],
        },
      });
      await prisma.auditLog.create({
        data: {
          userId: actorId,
          action: "PUBLISH_BLOG",
          entity: "BlogPost",
          entityId: post.id,
          details: payload.title,
        },
      });
    } catch (err) {
      console.error("Publish blog error:", err);
    }
  }
  return { success: true, slug };
}

export async function issueCertificateAction(payload: {
  studentEmail: string;
  courseSlug: string;
  certificateId: string;
  grade?: string;
}) {
  const actorId = await requireAdmin();
  if (isDatabaseConfigured()) {
    try {
      const user = await prisma.user.findUnique({
        where: { email: payload.studentEmail.toLowerCase().trim() },
      });
      const course = await prisma.course.findUnique({
        where: { slug: payload.courseSlug },
      });
      if (!user || !course) {
        return { success: false, message: "Student email or course not found in MongoDB." };
      }
      await prisma.certificate.upsert({
        where: { certificateId: payload.certificateId },
        update: { grade: payload.grade || "A+" },
        create: {
          certificateId: payload.certificateId,
          userId: user.id,
          courseId: course.id,
          grade: payload.grade || "A+",
        },
      });
      await prisma.auditLog.create({
        data: {
          userId: actorId,
          action: "ISSUE_CERTIFICATE",
          entity: "Certificate",
          entityId: payload.certificateId,
          details: `Issued to ${user.email}`,
        },
      });
    } catch (err) {
      console.error("Issue certificate error:", err);
      return { success: false, message: "Unable to issue certificate." };
    }
  }
  return { success: true, message: `Certificate ${payload.certificateId} issued!` };
}

export async function saveSeoMetadataAction(payload: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
}) {
  const actorId = await requireAdmin();
  if (isDatabaseConfigured()) {
    try {
      await prisma.seoPage.upsert({
        where: { path: payload.path },
        update: {
          title: payload.title,
          description: payload.description,
          keywords: payload.keywords || [],
        },
        create: {
          path: payload.path,
          title: payload.title,
          description: payload.description,
          keywords: payload.keywords || [],
        },
      });
      await prisma.auditLog.create({
        data: {
          userId: actorId,
          action: "UPDATE_SEO",
          entity: "SeoPage",
          entityId: payload.path,
        },
      });
    } catch (err) {
      console.error("Save SEO error:", err);
    }
  }
  return { success: true };
}
