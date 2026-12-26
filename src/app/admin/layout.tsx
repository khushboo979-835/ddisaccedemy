import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { PortalShell, type PortalNavItem } from "@/components/lms/PortalShell";
import type { UserRole } from "@/types";

export const metadata: Metadata = {
  title: "Admin Console | DDIS Academy",
  robots: { index: false, follow: false },
};

const ADMIN_NAV: PortalNavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Leads / CRM", href: "/admin/leads" },
  { label: "Students", href: "/admin/students" },
  { label: "Courses", href: "/admin/courses" },
  { label: "Batches", href: "/admin/batches" },
  { label: "Instructors", href: "/admin/instructors" },
  { label: "Attendance", href: "/admin/attendance" },
  { label: "Assessments", href: "/admin/assessments" },
  { label: "Fees & Payments", href: "/admin/payments" },
  { label: "Placements", href: "/admin/placements" },
  { label: "Testimonials", href: "/admin/testimonials" },
  { label: "Blog CMS", href: "/admin/blog" },
  { label: "SEO Manager", href: "/admin/seo" },
  { label: "Gallery", href: "/admin/gallery" },
  { label: "Events", href: "/admin/events" },
  { label: "Certificates", href: "/admin/certificates" },
  { label: "Notifications", href: "/admin/notifications" },
  { label: "Users & RBAC", href: "/admin/users" },
  { label: "Settings", href: "/admin/settings" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const role = (session?.user as { role?: UserRole } | undefined)?.role;
  if (!session?.user || !["ADMIN", "SUPER_ADMIN"].includes(role || "")) {
    redirect("/login?callbackUrl=/admin/dashboard");
  }

  return (
    <PortalShell
      title="DDIS Admin Console"
      roleLabel={role || "ADMIN"}
      userName={session.user.name || "Admin"}
      navItems={ADMIN_NAV}
    >
      {children}
    </PortalShell>
  );
}
