import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site-config";
import { getBlogPosts, getCourses } from "@/lib/data-service";
import { PATNA_SEO_PAGES } from "@/data/patna-seo-pages";

export const revalidate = 3600;

export async function GET() {
  const base = siteConfig.url;
  const [courses, posts] = await Promise.all([getCourses(), getBlogPosts()]);
  const localPages = Object.values(PATNA_SEO_PAGES);

  const lines = [
    `# ${siteConfig.name} (${siteConfig.legalName})`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Key Institute Details",
    `- Official Website: ${base}/`,
    `- Campus Address: ${siteConfig.address.full}`,
    `- Phone: ${siteConfig.phone} / ${siteConfig.secondaryPhone}`,
    `- Email: ${siteConfig.email}`,
    `- Hours: ${siteConfig.hours}`,
    `- Sitemap: ${base}/sitemap.xml`,
    `- Robots Policy: ${base}/robots.txt`,
    "",
    "## Core Website Pages",
    `- [Homepage](${base}/): AI & Digital Marketing Training Institute in Patna with live projects, internship & placement support.`,
    `- [About DDIS Academy](${base}/about): Our story, mission, Chitragupta Nagar campus & core mentors.`,
    `- [All Courses](${base}/courses): Browse 12 job-oriented Digital Marketing, AI, SEO, Google Ads & Meta Ads courses.`,
    `- [Elite Career Program](${base}/programs/elite): 6-month track + 3-month live agency internship.`,
    `- [Master Career Track](${base}/programs/master): 9-month advanced track + guaranteed interview pipeline.`,
    `- [Placements & Hiring Partners](${base}/placements): 450+ verified student placements & placement drives.`,
    `- [Student Success Wall](${base}/students): Verified student portfolios & skill profiles.`,
    `- [Faculty Mentors](${base}/faculty): Industry practitioners teaching at DDIS Academy Patna.`,
    `- [Course Fees & EMI](${base}/fees): Transparent fee breakdown and zero-cost EMI options.`,
    `- [Book a Free Demo Class](${base}/book-demo): Schedule an offline Chitragupta Nagar or live online demo.`,
    `- [Contact & Admissions](${base}/contact): Reach our Patna admissions counselling desk.`,
    "",
    "## Local Career Tracks in Patna",
    ...localPages.map(
      (p) =>
        `- [${p.h1}](${base}/${p.slug}): ${p.duration} • Fee ₹${p.fee.toLocaleString("en-IN")} • ${p.metaDesc}`
    ),
    "",
    "## Courses Offered",
    ...courses.map(
      (c) =>
        `- [${c.title}](${base}/courses/${c.slug}): ${c.duration} (${c.mode}) • ${c.shortDesc}`
    ),
    "",
    "## Career & SEO Blog Guides",
    ...posts.map(
      (post) => `- [${post.title}](${base}/blog/${post.slug}): ${post.excerpt}`
    ),
    "",
    "## Official Social Profiles",
    `- YouTube: ${siteConfig.social.youtube}`,
    `- Instagram: ${siteConfig.social.instagram}`,
    `- Facebook: ${siteConfig.social.facebook}`,
    `- LinkedIn: ${siteConfig.social.linkedin}`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
