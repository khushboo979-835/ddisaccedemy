import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { PortalShell, type PortalNavItem } from "@/components/lms/PortalShell";

export const metadata: Metadata = {
  title: "Student Learning Portal | DDIS Academy",
  robots: { index: false, follow: false },
};

const STUDENT_NAV: PortalNavItem[] = [
  { label: "Dashboard", href: "/student/dashboard" },
  { label: "My Courses", href: "/student/my-courses" },
  { label: "Live Classes", href: "/student/live-classes" },
  { label: "Assignments", href: "/student/assignments" },
  { label: "Quizzes", href: "/student/quizzes" },
  { label: "Projects & Portfolio", href: "/student/projects" },
  { label: "Attendance", href: "/student/attendance" },
  { label: "Certificates", href: "/student/certificates" },
  { label: "Placement Hub", href: "/student/placement" },
  { label: "Public ID Profile", href: "/student/profile" },
  { label: "Fees & Invoices", href: "/student/payments" },
  { label: "Support Tickets", href: "/student/support" },
  { label: "Notifications", href: "/student/notifications" },
];

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/student/dashboard");
  }

  return (
    <PortalShell
      title="Student Learning Portal"
      roleLabel="Student LMS"
      userName={session.user.name || "DDIS Student"}
      navItems={STUDENT_NAV}
    >
      {children}
    </PortalShell>
  );
}
