import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const patnaCourses = [
  { label: "Digital Marketing Course in Patna", href: "/digital-marketing-course-in-patna" },
  { label: "AI Course in Patna", href: "/ai-course-in-patna" },
  { label: "SEO Course in Patna", href: "/seo-course-in-patna" },
  { label: "Google Ads Course in Patna", href: "/google-ads-course-in-patna" },
  { label: "Meta Ads Course in Patna", href: "/meta-ads-course-in-patna" },
  { label: "Social Media Marketing in Patna", href: "/social-media-marketing-course-in-patna" },
  { label: "Graphic Design Course in Patna", href: "/graphic-design-course-in-patna" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#D9E5F7] bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + NAP */}
          <div>
            <Link
              href="/"
              aria-label="DDIS Academy Home"
              title="DDIS Academy Home"
              className="flex items-center gap-3"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#0057E7] bg-white shadow">
                <Image
                  src={siteConfig.logo}
                  alt="DDIS Academy Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="block text-base font-extrabold text-white">
                  {siteConfig.name}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Learn • Develop • Grow
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{siteConfig.address.full}</span>
              </p>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.secondaryPhoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{siteConfig.secondaryPhone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{siteConfig.email}</span>
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0057E7] text-white transition-colors text-xs font-bold"
              >
                IG
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0057E7] text-white transition-colors text-xs font-bold"
              >
                FB
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0057E7] text-white transition-colors text-xs font-bold"
              >
                IN
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-[#0057E7] text-white transition-colors text-xs font-bold"
              >
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Institute
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home — DDIS Academy", href: "/" },
                { label: "About DDIS Academy", href: "/about" },
                { label: "All Courses", href: "/courses" },
                { label: "Elite Career Program", href: "/programs/elite" },
                { label: "Master Career Track", href: "/programs/master" },
                { label: "Placements & Hiring", href: "/placements" },
                { label: "Student Success Wall", href: "/students" },
                { label: "Faculty Mentors", href: "/faculty" },
                { label: "Internship Program", href: "/internship" },
                { label: "Hire From Us", href: "/hire-from-us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#0057E7] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patna Course Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Patna Courses
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {patnaCourses.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#0057E7] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/fees" className="hover:text-[#0057E7] transition-colors">
                  Course Fees &amp; EMI
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#0057E7] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* GMB + Portals */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Google Verified &amp; Portals
            </h4>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                ))}
                <span className="font-stat ml-1 text-sm font-bold text-white">
                  {siteConfig.gmb.rating}/5
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Based on {siteConfig.gmb.reviewCount}+ Google Reviews in Patna
              </p>
              <a
                href={siteConfig.gmb.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#0F172A] hover:bg-[#0057E7] hover:text-white transition-colors"
              >
                Review us on Google
              </a>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <Link href="/student/dashboard" className="block hover:text-[#0057E7]">
                Student LMS Portal
              </Link>
              <Link href="/instructor/dashboard" className="block hover:text-[#0057E7]">
                Instructor Panel
              </Link>
              <Link href="/admin/dashboard" className="block hover:text-[#0057E7]">
                Admin Console
              </Link>
              <Link href="/blog" className="block hover:text-[#0057E7]">
                Career &amp; SEO Blog
              </Link>
            </div>
          </div>
        </div>

        {/* Service areas */}
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          <span className="font-semibold text-slate-300">Serving Patna &amp; Bihar: </span>
          {siteConfig.patnaAreas.join(" • ")}
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund Policy
            </Link>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
            <a href="/llms.txt" className="hover:text-white">
              LLMs.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
