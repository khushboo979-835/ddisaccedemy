# DDIS Academy — Launch & GMB Operations Checklist

## 1. Environment & MongoDB Setup
1. Create a MongoDB Atlas cluster (M0/M10) or local MongoDB instance.
2. Copy `.env.example` to `.env` and populate:
   - `DATABASE_URL` (MongoDB connection string)
   - `AUTH_SECRET` (`openssl rand -base64 32`)
   - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
   - `RESEND_API_KEY` & verified `EMAIL_FROM`
   - `CLOUDINARY_*` credentials
   - `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`
3. Push schema & seed MongoDB:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

## 2. Deployment (Vercel + Cloudflare DNS)
1. Push repository to GitHub and import into Vercel.
2. Add all production environment variables in Vercel Project Settings.
3. Point custom domain (`ddisacademy.com`) DNS through Cloudflare (`Proxied`, SSL mode `Full (Strict)`).
4. Enable `www` -> apex domain 301 redirect.

## 3. Search Console, Analytics & Tracking
- Submit `https://ddisacademy.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.
- Verify GA4 `generate_lead` & `purchase` events and Meta Pixel `Lead` & `Purchase` events on `/thank-you` and `/enroll/[slug]`.

## 4. Google Business Profile (GMB) Growth Plan
- **Exact NAP:** Match `src/lib/site-config.ts` across footer, `LocalBusiness` JSON-LD, and GMB (`3rd Floor, Maa Sharda Complex, Boring Road Crossing, Patna, Bihar 800001`, `+91 98765 43210`).
- **Primary Category:** `Training Institute` / `Computer Training Institute`; **Secondary:** `Educational Institution`.
- **Services & Products:** Add all 12 courses as Services and Elite/Master tracks as Products.
- **Weekly Cadence:** Upload 5 authentic Patna classroom/lab photos weekly + 2 Google Posts/week (new batch announcements & placement highlights).
- **Reviews:** Print QR standee linking to `siteConfig.gmb.reviewUrl` for classroom feedback.
- **Local Citations:** Maintain identical NAP on Justdial, Sulekha, IndiaMART, Shiksha, Collegedunia, LinkedIn, Instagram, Facebook & YouTube.
