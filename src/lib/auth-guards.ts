import type { UserRole } from "@/types";

export const ROLE_HOME: Record<UserRole, string> = {
  STUDENT: "/student/dashboard",
  INSTRUCTOR: "/instructor/dashboard",
  ADMIN: "/admin/dashboard",
  SUPER_ADMIN: "/admin/dashboard",
};

export function hasRequiredRole(
  userRole: UserRole | undefined,
  allowed: UserRole[]
): boolean {
  if (!userRole) return false;
  return allowed.includes(userRole);
}
