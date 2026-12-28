import NextAuth from "next-auth";
import { NextResponse, type NextRequest } from "next/server";
import { authConfig } from "@/lib/auth.config";
import type { UserRole } from "@/types";

const { auth } = NextAuth(authConfig);
const OFFICIAL_ORIGIN = "https://www.ddisacademy.com";

function getRequestHost(req: NextRequest): string {
  const rawHost =
    req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  return rawHost.split(",")[0].trim().split(":")[0].toLowerCase();
}

const isStudentPath = (p: string) => p === "/student" || p.startsWith("/student/");
const isInstructorPath = (p: string) =>
  p === "/instructor" || p.startsWith("/instructor/");
const isAdminPath = (p: string) => p === "/admin" || p.startsWith("/admin/");

const protectedAuthMiddleware = auth((req) => {
  const { pathname } = req.nextUrl;
  const user = req.auth?.user as { role?: UserRole } | undefined;
  const role = user?.role;

  if (isStudentPath(pathname)) {
    if (!user) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
    if (!["STUDENT", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
      return NextResponse.redirect(new URL("/login?error=unauthorized", req.url));
    }
  }

  if (isInstructorPath(pathname)) {
    if (!user) {
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
    if (!["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
      return NextResponse.redirect(new URL("/login?error=unauthorized", req.url));
    }
  }

  if (isAdminPath(pathname)) {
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

export default async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const host = getRequestHost(req);
  const isApiRoute = pathname.startsWith("/api/");
  const isSafeMethod = req.method === "GET" || req.method === "HEAD";

  // Permanently redirect the Vercel subdomain and non-www apex domain to the canonical www origin
  if (
    isSafeMethod &&
    !isApiRoute &&
    (host === "ddisaccedemy.vercel.app" || host === "ddisacademy.com")
  ) {
    const targetPath =
      pathname === "/&" ||
      pathname === "/%26" ||
      pathname.startsWith("/&") ||
      pathname.startsWith("/%26")
        ? "/"
        : pathname;
    const res = NextResponse.redirect(
      new URL(`${targetPath}${search}`, OFFICIAL_ORIGIN),
      308
    );
    if (host.endsWith(".vercel.app")) {
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return res;
  }

  // Redirect malformed /&, /%26, or trailing control paths to clean homepage
  if (
    pathname === "/&" ||
    pathname === "/%26" ||
    pathname.startsWith("/&") ||
    pathname.startsWith("/%26")
  ) {
    return NextResponse.redirect(new URL("/", req.url), 301);
  }

  const isProtected =
    isStudentPath(pathname) || isInstructorPath(pathname) || isAdminPath(pathname);

  const response = isProtected
    ? await (protectedAuthMiddleware as unknown as (r: NextRequest) => Promise<NextResponse>)(req)
    : NextResponse.next();

  // Prevent any *.vercel.app preview deployment URLs from ever being indexed
  if (host.endsWith(".vercel.app") && response) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2)$).*)",
  ],
};
