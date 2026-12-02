"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface PortalNavItem {
  label: string;
  href: string;
}

export function PortalShell({
  title,
  roleLabel,
  userName,
  navItems,
  children,
}: {
  title: string;
  roleLabel: string;
  userName: string;
  navItems: PortalNavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFBF7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-68 shrink-0 flex-col justify-between border-r border-[#F1E4D6] bg-white p-5">
        <div>
          <Link href="/" className="flex items-center gap-2.5 px-2 pb-5 border-b border-[#F1E4D6]">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316] text-white font-extrabold">
              D
            </div>
            <div>
              <span className="block text-sm font-extrabold text-[#0F172A]">DDIS LMS</span>
              <span className="block text-[10px] font-bold uppercase text-[#F97316]">
                {roleLabel}
              </span>
            </div>
          </Link>

          <nav className="mt-5 space-y-1 max-h-[72vh] overflow-y-auto pr-1">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== navItems[0]?.href && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "block rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#F97316] text-white shadow-sm"
                      : "text-[#475569] hover:bg-[#FFF3E8] hover:text-[#0F172A]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#F1E4D6] pt-4">
          <p className="truncate text-xs font-bold text-[#0F172A]">{userName}</p>
          <p className="text-[11px] text-[#64748B]">{roleLabel}</p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F1E4D6] bg-[#FFFBF7] py-2 text-xs font-bold text-[#0F172A] hover:bg-[#FFF3E8] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-[#F97316]" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#F1E4D6] bg-white/90 backdrop-blur-md px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-xl border border-[#F1E4D6] p-2 cursor-pointer"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <h1 className="text-base sm:text-lg font-extrabold text-[#0F172A] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="default">{roleLabel}</Badge>
            <Link
              href="/"
              className="text-xs font-bold text-[#F97316] hover:underline hidden sm:inline"
            >
              Public Site &rarr;
            </Link>
          </div>
        </header>

        {mobileOpen && (
          <div className="lg:hidden border-b border-[#F1E4D6] bg-white p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-xl px-3 py-2 text-sm font-semibold",
                  pathname === item.href ? "bg-[#F97316] text-white" : "text-[#0F172A]"
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="mt-2 w-full rounded-xl border border-[#F1E4D6] py-2 text-xs font-bold text-[#F97316]"
            >
              Sign Out
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
