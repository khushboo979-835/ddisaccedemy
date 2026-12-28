"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  GraduationCap,
  Menu,
  Phone,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

const megaMenus = {
  Courses: [
    {
      title: "AI & Digital Marketing Master",
      desc: "Flagship 6-month job-ready track in Patna",
      href: "/courses/digital-marketing-master",
      icon: Sparkles,
    },
    {
      title: "AI for Marketers & Automation",
      desc: "ChatGPT, Midjourney, AI Agents & workflows",
      href: "/courses/ai-for-marketers",
      icon: Sparkles,
    },
    {
      title: "SEO & Content Growth",
      desc: "Rank #1 on Google Search & Maps",
      href: "/courses/seo-mastery",
      icon: BookOpen,
    },
    {
      title: "Performance Marketing (Google + Meta)",
      desc: "Scale ROI with Google Ads & Meta Ads",
      href: "/courses/performance-marketing",
      icon: Award,
    },
    {
      title: "All 12 Courses",
      desc: "Browse by duration, mode & fee",
      href: "/courses",
      icon: GraduationCap,
    },
  ],
  Programs: [
    {
      title: "Elite Career Program",
      desc: "6 months + 3-month live agency internship",
      href: "/programs/elite",
      icon: Award,
    },
    {
      title: "Master Career Track",
      desc: "9 months + guaranteed interview pipeline",
      href: "/programs/master",
      icon: Sparkles,
    },
    {
      title: "Live Project Internship",
      desc: "Work on real Patna & pan-India brands",
      href: "/internship",
      icon: Briefcase,
    },
  ],
  Placements: [
    {
      title: "Placement Boarding Passes",
      desc: "450+ students placed across India",
      href: "/placements",
      icon: Briefcase,
    },
    {
      title: "Student ID Wall",
      desc: "Verified student portfolios & certificates",
      href: "/students",
      icon: Users,
    },
    {
      title: "Alumni Network",
      desc: "See where our Patna graduates work",
      href: "/alumni",
      icon: GraduationCap,
    },
    {
      title: "Hire From DDIS",
      desc: "Recruit pre-trained AI & marketing talent",
      href: "/hire-from-us",
      icon: Briefcase,
    },
  ],
  Resources: [
    {
      title: "SEO & AI Career Blog",
      desc: "In-depth guides, salaries & Patna trends",
      href: "/blog",
      icon: BookOpen,
    },
    {
      title: "Free Templates & Prompts",
      desc: "Download SEO checklists & AI prompt packs",
      href: "/resources",
      icon: Sparkles,
    },
    {
      title: "Workshops & Webinars",
      desc: "Free weekend masterclasses in Patna",
      href: "/events",
      icon: Users,
    },
    {
      title: "Verify Certificate",
      desc: "Public QR certificate authenticity check",
      href: "/verify/DDIS-2026-001",
      icon: Award,
    },
  ],
};

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<keyof typeof megaMenus | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="DDIS Academy Home"
          title="DDIS Academy Home"
          className="flex items-center gap-2.5"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#0057E7]/25 bg-white shadow-sm">
            <Image
              src={siteConfig.logo}
              alt="DDIS Academy Logo"
              width={44}
              height={44}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div>
            <span className="block text-base font-extrabold leading-none text-[#0F172A]">
              {siteConfig.name}
            </span>
            <span className="block text-[10px] font-semibold tracking-wider uppercase text-[#0057E7]">
              Learn • Develop • Grow
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          <Link
            href="/"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] hover:text-[#0057E7] transition-colors"
          >
            Home
          </Link>
          {(Object.keys(megaMenus) as Array<keyof typeof megaMenus>).map((key) => (
            <div
              key={key}
              className="relative"
              onMouseEnter={() => setOpenMenu(key)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] hover:text-[#0057E7] transition-colors cursor-pointer"
              >
                {key} <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {openMenu === key && (
                <div className="absolute left-0 top-full pt-2 w-80">
                  <div className="rounded-3xl border border-[#D9E5F7] bg-white p-3 elevated-shadow">
                    {megaMenus[key].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-2xl p-3 hover:bg-[#EAF2FF]/70 transition-colors"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#0057E7]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#0F172A]">{item.title}</p>
                            <p className="text-xs text-[#64748B]">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            href="/faculty"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] hover:text-[#0057E7] transition-colors"
          >
            Faculty
          </Link>
          <Link
            href="/about"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] hover:text-[#0057E7] transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] hover:text-[#0057E7] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/login"
            className="rounded-2xl border border-[#D9E5F7] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF] transition-colors"
          >
            LMS Login
          </Link>
          <Link href="/book-demo">
            <Button size="sm">Book Free Demo</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            aria-label="Call DDIS Academy"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9E5F7] bg-white text-[#0057E7]"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9E5F7] bg-white text-[#0F172A] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D9E5F7] bg-[#F8FAFF] px-4 py-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[#D9E5F7] bg-white px-3 py-2.5 text-center text-sm font-bold text-[#0057E7] hover:bg-[#EAF2FF]"
              >
                Home
              </Link>
              <Link
                href="/courses"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[#D9E5F7] bg-white px-3 py-2.5 text-center text-sm font-bold text-[#0F172A] hover:bg-[#EAF2FF]"
              >
                All Courses
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[#D9E5F7] bg-white px-3 py-2.5 text-center text-sm font-bold text-[#0F172A] hover:bg-[#EAF2FF]"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl border border-[#D9E5F7] bg-white px-3 py-2.5 text-center text-sm font-bold text-[#0F172A] hover:bg-[#EAF2FF]"
              >
                Contact
              </Link>
            </div>
            {(Object.keys(megaMenus) as Array<keyof typeof megaMenus>).map((group) => (
              <div key={group} className="rounded-2xl border border-[#D9E5F7] bg-white p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0057E7]">
                  {group}
                </p>
                <div className="mt-2 grid gap-1.5">
                  {megaMenus[group].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-2.5 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#EAF2FF]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-2xl border border-[#D9E5F7] bg-white py-3 text-sm font-bold text-[#0F172A]"
              >
                LMS Login
              </Link>
              <Link
                href="/book-demo"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-2xl bg-[#0057E7] py-3 text-sm font-bold text-white"
              >
                Book Free Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
