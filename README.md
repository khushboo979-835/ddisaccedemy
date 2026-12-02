# DDIS Academy — Website + Full LMS (Next.js 15 + MongoDB)

Production-grade institute website, SEO engine, and multi-role Learning Management System (LMS) for **DDIS Academy** (Patna, Bihar).

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript strict, Server Components)
- **Styling:** Tailwind CSS v4 (Warm Light Theme `#FFFBF7`, Primary `#F97316`, Ink `#0F172A`, Teal `#14B8A6`, Violet `#7C3AED`)
- **Animations:** Framer Motion, GSAP + ScrollTrigger, Lenis Smooth Scroll
- **Database:** MongoDB + Prisma ORM (`provider = "mongodb"`)
- **Auth:** Auth.js v5 (`STUDENT`, `INSTRUCTOR`, `ADMIN`, `SUPER_ADMIN`)
- **Payments & Email:** Razorpay (Orders + HMAC verification + Webhooks) & Resend
- **Admin Tooling:** TanStack Table (CSV export), Recharts, Tiptap Rich Editor

## Quick Start

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma db push   # after adding MongoDB DATABASE_URL in .env
npm run db:seed      # optional demo seed
npm run dev
```

## Demo Logins (Password: `Password@123`)
- **Student LMS:** `student@ddisacademy.com` -> `/student/dashboard`
- **Instructor:** `instructor@ddisacademy.com` -> `/instructor/dashboard`
- **Admin:** `admin@ddisacademy.com` -> `/admin/dashboard`
- **Super Admin:** `superadmin@ddisacademy.com` -> `/admin/dashboard`

## Customizing Academy Details & Adding Courses
- Update brand name, Patna address, phone, WhatsApp, GMB review link, and tracking IDs in `src/lib/site-config.ts`.
- Add new courses or Patna local SEO landing pages in `src/data/academy-data.ts`, `src/data/patna-seo-pages.ts`, or via `/admin/courses` and `/admin/seo`.

## Verification Commands
```bash
npm run lint
npm run typecheck
npm run test:payments
npm run build
```
