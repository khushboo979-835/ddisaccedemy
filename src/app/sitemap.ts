import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import {
  getBlogPosts,
  getCourses,
  getEvents,
  getFaculty,
  getStudents,
} from "@/lib/data-service";
import { PATNA_SEO_PAGES } from "@/data/patna-seo-pages";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/programs/elite",
    "/programs/master",
    "/placements",
    "/students",
    "/alumni",
    "/faculty",
    "/internship",
    "/hire-from-us",
    "/blog",
    "/resources",
    "/events",
    "/gallery",
    "/contact",
    "/book-demo",
    "/faq",
    "/fees",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const [courses, posts, students, faculty] = await Promise.all([
    getCourses(),
    getBlogPosts(),
    getStudents(),
    getFaculty(),
  ]);
  const events = getEvents();

  const seoPages = Object.keys(PATNA_SEO_PAGES).map((slug) => ({
    url: `${base}/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const courseEntries = courses.map((c) => ({
    url: `${base}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogEntries = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const studentEntries = students.map((s) => ({
    url: `${base}/students/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const facultyEntries = faculty.map((f) => ({
    url: `${base}/faculty/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const eventEntries = events.map((e) => ({
    url: `${base}/events/${e.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...seoPages,
    ...courseEntries,
    ...blogEntries,
    ...studentEntries,
    ...facultyEntries,
    ...eventEntries,
  ];
}
