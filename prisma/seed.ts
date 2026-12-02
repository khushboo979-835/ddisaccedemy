import { PrismaClient, Role, PlacementStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  BLOG_POSTS_DATA,
  COURSES_DATA,
  EVENTS_DATA,
  FACULTY_DATA,
  GALLERY_DATA,
  PLACEMENTS_DATA,
  RESOURCES_DATA,
  STUDENTS_DATA,
  TESTIMONIALS_DATA,
} from "../src/data/academy-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding DDIS Academy MongoDB database...");
  const passwordHash = await bcrypt.hash("Password@123", 10);

  // 1. Core Role Users
  const demoStudent = await prisma.user.upsert({
    where: { email: "student@ddisacademy.com" },
    update: {},
    create: {
      name: "Aditya Kumar",
      email: "student@ddisacademy.com",
      phone: "+91 98765 11111",
      passwordHash,
      role: Role.STUDENT,
    },
  });

  await prisma.user.upsert({
    where: { email: "instructor@ddisacademy.com" },
    update: {},
    create: {
      name: "Aarav Verma",
      email: "instructor@ddisacademy.com",
      phone: "+91 98765 22222",
      passwordHash,
      role: Role.INSTRUCTOR,
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@ddisacademy.com" },
    update: {},
    create: {
      name: "Priya Admin",
      email: "admin@ddisacademy.com",
      phone: "+91 98765 33333",
      passwordHash,
      role: Role.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: "superadmin@ddisacademy.com" },
    update: {},
    create: {
      name: "DDIS Super Admin",
      email: "superadmin@ddisacademy.com",
      phone: "+91 98765 44444",
      passwordHash,
      role: Role.SUPER_ADMIN,
    },
  });

  // 2. Faculty
  const instructorMap = new Map<string, string>();
  for (const fac of FACULTY_DATA) {
    const email = `${fac.slug}@ddisacademy.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name: fac.name,
        email,
        passwordHash,
        role: Role.INSTRUCTOR,
      },
    });

    const profile = await prisma.instructorProfile.upsert({
      where: { slug: fac.slug },
      update: {},
      create: {
        userId: user.id,
        slug: fac.slug,
        title: fac.title,
        photo: fac.photo,
        bio: fac.bio,
        experienceYears: fac.experienceYears,
        specialties: fac.specialties,
        companiesWorked: fac.companiesWorked,
        timelineJson: JSON.stringify(fac.timeline),
        studentsMentored: fac.studentsMentored,
      },
    });
    instructorMap.set(fac.slug, profile.id);
  }

  // 3. Categories & Courses
  const categoryMap = new Map<string, string>();
  for (const c of COURSES_DATA) {
    if (!categoryMap.has(c.categorySlug)) {
      const cat = await prisma.category.upsert({
        where: { slug: c.categorySlug },
        update: {},
        create: {
          slug: c.categorySlug,
          name: c.category,
          description: `${c.category} courses in Patna with live projects and placement support.`,
        },
      });
      categoryMap.set(c.categorySlug, cat.id);
    }

    const existingCourse = await prisma.course.findUnique({ where: { slug: c.slug } });
    if (!existingCourse) {
      await prisma.course.create({
        data: {
          slug: c.slug,
          title: c.title,
          shortDesc: c.shortDesc,
          longDesc: c.shortDesc,
          level: c.level,
          mode: c.mode,
          duration: c.duration,
          price: c.price,
          discountPrice: c.discountPrice ?? undefined,
          emiInfo: c.emiInfo ?? undefined,
          seatsTotal: c.seatsTotal,
          seatsFilled: c.seatsFilled,
          tools: c.tools,
          outcomes: c.outcomes,
          projects: c.projects,
          featured: Boolean(c.featured),
          rating: c.rating,
          categoryId: categoryMap.get(c.categorySlug)!,
          instructorId: instructorMap.get(c.instructorSlug),
          modules: {
            create: c.modules.map((m, mIdx) => ({
              title: m.title,
              duration: m.duration,
              order: mIdx + 1,
              lessons: {
                create: m.lessons.map((l, lIdx) => ({
                  title: l.title,
                  duration: l.duration,
                  type: l.type,
                  order: lIdx + 1,
                  isFreePreview: Boolean(l.isFreePreview),
                })),
              },
            })),
          },
        },
      });
    }
  }

  // 4. Students & Placements
  for (const st of STUDENTS_DATA) {
    const user = await prisma.user.upsert({
      where: { email: `${st.slug}@student.ddisacademy.com` },
      update: {},
      create: {
        name: st.name,
        email: `${st.slug}@student.ddisacademy.com`,
        passwordHash,
        role: Role.STUDENT,
      },
    });
    await prisma.studentProfile.upsert({
      where: { slug: st.slug },
      update: {},
      create: {
        userId: user.id,
        slug: st.slug,
        batchCode: st.batchCode,
        photo: st.photo,
        bio: st.bio,
        skills: st.skills,
        projectsJson: JSON.stringify(st.projects),
        socialsJson: st.socials ? JSON.stringify(st.socials) : undefined,
        isPublic: st.isPublic,
        placementStatus: st.placementStatus as PlacementStatus,
        streakDays: 14,
        points: 1240,
      },
    });
  }

  for (const pl of PLACEMENTS_DATA) {
    const company = await prisma.company.upsert({
      where: { name: pl.company },
      update: {},
      create: {
        name: pl.company,
        sector: pl.companySector,
        city: pl.city,
      },
    });
    const sp = await prisma.studentProfile.findUnique({ where: { slug: pl.studentSlug } });
    if (sp) {
      await prisma.placement.create({
        data: {
          studentProfileId: sp.id,
          companyId: company.id,
          role: pl.role,
          packageLpa: pl.packageLpa,
          placedDate: pl.placedDate,
          batchYear: pl.batchYear,
        },
      });
    }
  }

  // 5. Testimonials, Blogs, Events, Resources, Gallery
  const testCount = await prisma.testimonial.count();
  if (testCount === 0) {
    await prisma.testimonial.createMany({
      data: TESTIMONIALS_DATA.map((t) => ({
        name: t.name,
        role: t.role,
        company: t.company,
        course: t.course,
        rating: t.rating,
        quote: t.quote,
        photo: t.photo,
        videoUrl: t.videoUrl,
      })),
    });
  }

  for (const post of BLOG_POSTS_DATA) {
    const cat = await prisma.blogCategory.upsert({
      where: { slug: post.categorySlug },
      update: {},
      create: { slug: post.categorySlug, name: post.category },
    });
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        authorName: post.authorName,
        authorRole: post.authorRole,
        readTime: post.readTime,
        tags: post.tags,
        categoryId: cat.id,
      },
    });
  }

  for (const ev of EVENTS_DATA) {
    await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {},
      create: {
        slug: ev.slug,
        title: ev.title,
        description: ev.description,
        dateLabel: ev.dateLabel,
        mode: ev.mode,
        speaker: ev.speaker,
        seatsLeft: ev.seatsLeft,
      },
    });
  }

  for (const res of RESOURCES_DATA) {
    await prisma.resource.upsert({
      where: { slug: res.slug },
      update: {},
      create: {
        slug: res.slug,
        title: res.title,
        description: res.description,
        category: res.category,
        fileUrl: res.fileUrl,
        downloads: res.downloads,
      },
    });
  }

  const galleryCount = await prisma.galleryItem.count();
  if (galleryCount === 0) {
    await prisma.galleryItem.createMany({
      data: GALLERY_DATA.map((g) => ({
        title: g.title,
        category: g.category,
        mediaUrl: g.mediaUrl,
      })),
    });
  }

  // Ensure demo student has an active enrollment & certificate
  const flagship = await prisma.course.findUnique({ where: { slug: "digital-marketing-master" } });
  if (flagship) {
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: { userId: demoStudent.id, courseId: flagship.id },
      },
      update: {},
      create: {
        userId: demoStudent.id,
        courseId: flagship.id,
        progressPct: 68,
      },
    });
    await prisma.certificate.upsert({
      where: { certificateId: "DDIS-2026-001" },
      update: {},
      create: {
        certificateId: "DDIS-2026-001",
        userId: demoStudent.id,
        courseId: flagship.id,
        grade: "A+",
      },
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
