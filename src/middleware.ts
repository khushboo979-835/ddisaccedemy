import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";
import type { UserRole } from "@/types";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;

  // Redirect malformed /&, /%26, or trailing control paths to clean homepage
  if (
    pathname === "/&" ||
    pathname === "/%26" ||
    pathname.startsWith("/&") ||
    pathname.startsWith("/%26")
  ) {
    const cleanUrl = new URL("/", req.url);
    return NextResponse.redirect(cleanUrl, 301);
  }

  const user = req.auth?.user as { role?: UserRole } | undefined;
  const role = user?.role;

  if (pathname.startsWith("/student")) {
    if (!user) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
    if (!["STUDENT", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
      return NextResponse.redirect(new URL("/login?error=unauthorized", req.url));
    }
  }

  if (pathname.startsWith("/instructor")) {
    if (!user) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
    if (!["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
      return NextResponse.redirect(new URL("/login?error=unauthorized", req.url));
    }
  }

  if (pathname.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
    if (!["ADMIN", "SUPER_ADMIN"].includes(role || "")) {
      return NextResponse.redirect(new URL("/login?error=unauthorized", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/student/:path*", "/instructor/:path*", "/admin/:path*", "/&", "/%26"],
};
