export type UserRole = "STUDENT" | "INSTRUCTOR" | "ADMIN" | "SUPER_ADMIN";
export type LeadStatus = "NEW" | "CONTACTED" | "DEMO_BOOKED" | "ENROLLED" | "LOST";

export interface CourseCardData {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  category: string;
  categorySlug: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Career Track";
  mode: "Offline + Live" | "Online Live" | "Hybrid";
  duration: string;
  price: number;
  discountPrice?: number | null;
  emiInfo?: string | null;
  seatsTotal: number;
  seatsFilled: number;
  tools: string[];
  outcomes: string[];
  featured?: boolean;
  rating: number;
  studentsCount: number;
  nextBatchDate: string;
  instructorName: string;
  instructorSlug: string;
  modules: Array<{
    title: string;
    duration: string;
    lessons: Array<{ title: string; duration: string; type: "VIDEO" | "NOTE" | "LIVE" | "FILE"; isFreePreview?: boolean }>;
  }>;
  projects: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface StudentCardData {
  id: string;
  slug: string;
  name: string;
  photo: string;
  batchCode: string;
  courseName: string;
  bio: string;
  skills: string[];
  projects: Array<{ title: string; summary: string; metric?: string }>;
  certificatesCount: number;
  placementStatus: "PLACED" | "INTERNING" | "OPEN_TO_WORK";
  company?: string;
  role?: string;
  isPublic: boolean;
  socials?: { linkedin?: string; portfolio?: string; instagram?: string };
}

export interface PlacementCardData {
  id: string;
  studentName: string;
  studentSlug: string;
  studentPhoto: string;
  company: string;
  companySector: string;
  role: string;
  packageLpa: string;
  placedDate: string;
  courseName: string;
  batchYear: number;
  city: string;
}

export interface FacultyCardData {
  id: string;
  slug: string;
  name: string;
  title: string;
  photo: string;
  experienceYears: number;
  bio: string;
  specialties: string[];
  companiesWorked: string[];
  coursesTaught: string[];
  timeline: Array<{ period: string; role: string; org: string }>;
  studentsMentored: number;
}

export interface TestimonialCardData {
  id: string;
  name: string;
  role: string;
  company?: string;
  course: string;
  rating: number;
  quote: string;
  photo: string;
  videoUrl?: string;
  badge?: string;
}

export interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  readTime: string;
  publishedAt: string;
  tags: string[];
}

export interface ProgramData {
  slug: "elite" | "master";
  name: string;
  tagline: string;
  badge: string;
  recommended?: boolean;
  duration: string;
  mode: string;
  price: number;
  discountPrice: number;
  emiMonthly: number;
  highlights: string[];
  phases: Array<{ phase: string; title: string; duration: string; details: string }>;
  outcomes: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}
