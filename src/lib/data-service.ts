import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import {
  BLOG_POSTS_DATA,
  COURSES_DATA,
  EVENTS_DATA,
  FACULTY_DATA,
  FAQS_DATA,
  GALLERY_DATA,
  PLACEMENTS_DATA,
  PROGRAMS_DATA,
  RESOURCES_DATA,
  STUDENTS_DATA,
  TESTIMONIALS_DATA,
} from "@/data/academy-data";
import type {
  BlogPostData,
  CourseCardData,
  FacultyCardData,
  PlacementCardData,
  StudentCardData,
  TestimonialCardData,
} from "@/types";

export async function getCourses(): Promise<CourseCardData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.course.findMany({
        where: { status: "PUBLISHED" },
        include: {
          category: true,
          instructor: { include: { user: true } },
          modules: {
            orderBy: { order: "asc" },
            include: { lessons: { orderBy: { order: "asc" } } },
          },
          _count: { select: { enrollments: true } },
        },
        orderBy: [{ featured: "desc" }, { createdAt: "asc" }],
      });

      if (rows.length > 0) {
        return rows.map((c) => ({
          id: c.id,
          slug: c.slug,
          title: c.title,
          shortDesc: c.shortDesc,
          category: c.category.name,
          categorySlug: c.category.slug,
          level: c.level as CourseCardData["level"],
          mode: c.mode as CourseCardData["mode"],
          duration: c.duration,
          price: c.price,
          discountPrice: c.discountPrice,
          emiInfo: c.emiInfo,
          seatsTotal: c.seatsTotal,
          seatsFilled: c.seatsFilled,
          tools: c.tools,
          outcomes: c.outcomes,
          featured: c.featured,
          rating: c.rating,
          studentsCount: 400 + c._count.enrollments,
          nextBatchDate: "Monday, 10:00 AM (Chitragupta Nagar)",
          instructorName: c.instructor?.user.name || "Aarav Verma",
          instructorSlug: c.instructor?.slug || "aarav-verma",
          modules: c.modules.map((m) => ({
            title: m.title,
            duration: m.duration,
            lessons: m.lessons.map((l) => ({
              title: l.title,
              duration: l.duration,
              type: l.type,
              isFreePreview: l.isFreePreview,
            })),
          })),
          projects: c.projects,
          faqs: FAQS_DATA.slice(0, 3),
        }));
      }
    } catch {
      // Fallback gracefully when MongoDB is not live
    }
  }
  return COURSES_DATA;
}

export async function getCourseBySlug(slug: string): Promise<CourseCardData | undefined> {
  const all = await getCourses();
  return all.find((c) => c.slug === slug);
}

export async function getStudents(): Promise<StudentCardData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.studentProfile.findMany({
        where: { isPublic: true, approved: true },
        include: {
          user: true,
          placements: { include: { company: true } },
        },
        take: 30,
      });
      if (rows.length > 0) {
        return rows.map((s) => ({
          id: s.id,
          slug: s.slug,
          name: s.user.name,
          photo:
            s.photo ||
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
          batchCode: s.batchCode,
          courseName: "AI & Digital Marketing",
          bio: s.bio || "DDIS Academy Learner, Patna",
          skills: s.skills,
          projects: s.projectsJson ? JSON.parse(s.projectsJson) : [],
          certificatesCount: 4,
          placementStatus: s.placementStatus,
          company: s.placements[0]?.company.name,
          role: s.placements[0]?.role,
          isPublic: s.isPublic,
          socials: s.socialsJson ? JSON.parse(s.socialsJson) : undefined,
        }));
      }
    } catch {
      // Fallback
    }
  }
  return STUDENTS_DATA;
}

export async function getStudentBySlug(slug: string): Promise<StudentCardData | undefined> {
  const all = await getStudents();
  return all.find((s) => s.slug === slug);
}

export async function getPlacements(): Promise<PlacementCardData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.placement.findMany({
        include: {
          studentProfile: { include: { user: true } },
          company: true,
        },
        orderBy: { createdAt: "desc" },
      });
      if (rows.length > 0) {
        return rows.map((p) => ({
          id: p.id,
          studentName: p.studentProfile.user.name,
          studentSlug: p.studentProfile.slug,
          studentPhoto:
            p.studentProfile.photo ||
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop",
          company: p.company.name,
          companySector: p.company.sector,
          role: p.role,
          packageLpa: p.packageLpa,
          placedDate: p.placedDate,
          courseName: "Elite Career Program",
          batchYear: p.batchYear,
          city: p.company.city,
        }));
      }
    } catch {
      // Fallback
    }
  }
  return PLACEMENTS_DATA;
}

export async function getFaculty(): Promise<FacultyCardData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.instructorProfile.findMany({
        include: { user: true, courses: true },
      });
      if (rows.length > 0) {
        return rows.map((f) => ({
          id: f.id,
          slug: f.slug,
          name: f.user.name,
          title: f.title,
          photo:
            f.photo ||
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
          experienceYears: f.experienceYears,
          bio: f.bio,
          specialties: f.specialties,
          companiesWorked: f.companiesWorked,
          coursesTaught: f.courses.map((c) => c.title),
          timeline: f.timelineJson ? JSON.parse(f.timelineJson) : [],
          studentsMentored: f.studentsMentored,
        }));
      }
    } catch {
      // Fallback
    }
  }
  return FACULTY_DATA;
}

export async function getFacultyBySlug(slug: string): Promise<FacultyCardData | undefined> {
  const all = await getFaculty();
  return all.find((f) => f.slug === slug);
}

export async function getTestimonials(): Promise<TestimonialCardData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.testimonial.findMany({
        where: { approved: true },
        orderBy: { createdAt: "desc" },
      });
      if (rows.length > 0) {
        return rows.map((t) => ({
          id: t.id,
          name: t.name,
          role: t.role,
          company: t.company || undefined,
          course: t.course,
          rating: t.rating,
          quote: t.quote,
          photo:
            t.photo ||
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop",
          videoUrl: t.videoUrl || undefined,
        }));
      }
    } catch {
      // Fallback
    }
  }
  return TESTIMONIALS_DATA;
}

export async function getBlogPosts(): Promise<BlogPostData[]> {
  if (isDatabaseConfigured()) {
    try {
      const rows = await prisma.blogPost.findMany({
        where: { published: true },
        include: { category: true },
        orderBy: { publishedAt: "desc" },
      });
      if (rows.length > 0) {
        return rows.map((b) => ({
          id: b.id,
          slug: b.slug,
          title: b.title,
          excerpt: b.excerpt,
          content: b.content,
          category: b.category.name,
          categorySlug: b.category.slug,
          coverImage:
            b.coverImage ||
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=600&fit=crop",
          authorName: b.authorName,
          authorRole: b.authorRole,
          readTime: b.readTime,
          publishedAt: b.publishedAt.toISOString().split("T")[0],
          tags: b.tags,
        }));
      }
    } catch {
      // Fallback
    }
  }
  return BLOG_POSTS_DATA;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostData | undefined> {
  const all = await getBlogPosts();
  return all.find((b) => b.slug === slug);
}

export function getPrograms() {
  return PROGRAMS_DATA;
}

export function getFaqs() {
  return FAQS_DATA;
}

export function getEvents() {
  return EVENTS_DATA;
}

export function getResources() {
  return RESOURCES_DATA;
}

export function getGallery() {
  return GALLERY_DATA;
}
