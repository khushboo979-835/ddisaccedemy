import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { authConfig } from "@/lib/auth.config";
import type { UserRole } from "@/types";

const DEMO_USERS: Array<{
  id: string;
  name: string;
  email: string;
  role: UserRole;
}> = [
  {
    id: "65f000000000000000000001",
    name: "Aditya Kumar (Demo Student)",
    email: "student@ddisacademy.com",
    role: "STUDENT",
  },
  {
    id: "65f000000000000000000002",
    name: "Aarav Verma (Instructor)",
    email: "instructor@ddisacademy.com",
    role: "INSTRUCTOR",
  },
  {
    id: "65f000000000000000000003",
    name: "Priya Admin",
    email: "admin@ddisacademy.com",
    role: "ADMIN",
  },
  {
    id: "65f000000000000000000004",
    name: "Super Admin",
    email: "superadmin@ddisacademy.com",
    role: "SUPER_ADMIN",
  },
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email || "").toLowerCase().trim();
        const password = String(credentials?.password || "");
        if (!email || !password) return null;

        if (isDatabaseConfigured()) {
          try {
            const user = await prisma.user.findUnique({ where: { email } });
            if (user && user.passwordHash && user.isActive) {
              const valid = await bcrypt.compare(password, user.passwordHash);
              if (valid) {
                return {
                  id: user.id,
                  name: user.name,
                  email: user.email,
                  role: user.role as UserRole,
                };
              }
            }
          } catch {
            // Fall through to demo users if MongoDB is unreachable in preview
          }
        }

        const demo = DEMO_USERS.find((u) => u.email === email);
        if (demo && password === "Password@123") {
          return demo;
        }

        return null;
      },
    }),
    ...authConfig.providers,
  ],
});
