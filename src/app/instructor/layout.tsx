import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { PortalShell, type PortalNavItem } from "@/components/lms/PortalShell";
import type { UserRole } from "@/types";

export const metadata: Metadata = {
  title: "Instructor Workspace | DDIS Academy",
  robots: { index: false, follow: false },
};

const INSTRUCTOR_NAV: PortalNavItem[] = [
  { label: "Dashboard", href: "/instructor/dashboard" },
  { label: "My Batches", href: "/instructor/batches" },
  { label: "Upload Lessons", href: "/instructor/lessons" },
  { label: "Live Class Scheduler", href: "/instructor/live" },
  { label: "Mark Attendance", href: "/instructor/attendance" },
  { label: "Grade Assignments", href: "/instructor/grading" },
  { label: "Quiz Builder", href: "/instructor/quizzes" },
];

export default async function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const role = (session?.user as { role?: UserRole } | undefined)?.role;
  if (!session?.user || !["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
    redirect("/login?callbackUrl=/instructor/dashboard");
  }

  return (
    <PortalShell
      title="Instructor Workspace"
      roleLabel="Instructor"
      userName={session.user.name || "Mentor"}
      navItems={INSTRUCTOR_NAV}
    >
      {children}
    </PortalShell>
  );
}
