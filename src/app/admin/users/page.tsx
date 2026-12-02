import { Badge } from "@/components/ui/badge";

export default function AdminUsersRbacPage() {
  const users = [
    { name: "DDIS Super Admin", email: "superadmin@ddisacademy.com", role: "SUPER_ADMIN" },
    { name: "Priya Admin", email: "admin@ddisacademy.com", role: "ADMIN" },
    { name: "Aarav Verma", email: "instructor@ddisacademy.com", role: "INSTRUCTOR" },
    { name: "Aditya Kumar", email: "student@ddisacademy.com", role: "STUDENT" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Users, RBAC Matrix &amp; Audit Logs</h2>
      <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow space-y-3">
        {users.map((u) => (
          <div key={u.email} className="flex items-center justify-between rounded-2xl border border-[#F1E4D6] bg-[#FFFBF7] px-4 py-3">
            <div>
              <p className="font-bold text-[#0F172A]">{u.name}</p>
              <p className="text-xs text-[#64748B]">{u.email}</p>
            </div>
            <Badge variant="violet">{u.role}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
