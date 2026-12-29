const OFFICIAL_SITE_URL = "https://www.ddisacademy.com";

function resolveSiteUrl(): string {
  const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (!envUrl) return OFFICIAL_SITE_URL;

  const normalized = envUrl
    .replace(/^https?:\/\//i, "")
    .toLowerCase();

  const shouldForceOfficial =
    normalized.includes("vercel.app") ||
    normalized.includes("localhost") ||
    normalized.includes("127.0.0.1") ||
    normalized === "ddisacademy.com";

  // Always enforce https://www.ddisacademy.com (the canonical 200 OK primary host)
  // so preview/Vercel, localhost, or 308-redirecting apex URLs never leak into SEO tags.
  if (shouldForceOfficial) {
    return OFFICIAL_SITE_URL;
  }

  return envUrl.startsWith("http://") || envUrl.startsWith("https://")
    ? envUrl
    : `https://${envUrl}`;
}

export const siteConfig = {
  name: "DDIS Academy",
  legalName: "Digital Developer Infinite Solution Academy (DDIS Academy)",
  tagline: "Learn • Develop • Grow — Best AI & Digital Marketing Institute in Patna",
  description:
    "Join DDIS Academy (Digital Developer Infinite Solution Academy) in Patna for AI-powered Digital Marketing, Web Development, Graphic Designing, Video Editing & Content Creation with live projects, internship & placement support.",
  url: resolveSiteUrl(),
  logo: "/images/ddis-logo.jpg",
  city: "Patna",
  state: "Bihar",
  stateCode: "IN-BR",
  country: "India",
  postalCode: "800026",
  address: {
    street: "Sudha Milk Parlor, 3rd Floor, Mahatma Gandhi Nagar",
    locality: "Chitragupta Nagar",
    city: "Patna",
    state: "Bihar",
    postalCode: "800026",
    country: "IN",
    full: "Sudha Milk Parlor, 3rd Floor, Mahatma Gandhi Nagar, Chitragupta Nagar, Patna, Bihar – 800026",
  },
  geo: {
    latitude: "25.5941",
    longitude: "85.1589",
  },
  phone: "+91 75440 65425",
  phoneHref: "tel:+917544065425",
  secondaryPhone: "+91 74884 82052",
  secondaryPhoneHref: "tel:+917488482052",
  whatsappNumber: "917544065425",
  email: "digitaldeveloperinfinitysoluti@gmail.com",
  supportEmail: "digitaldeveloperinfinitysoluti@gmail.com",
  hours: "Mon - Sat: 9:00 AM - 7:30 PM",
  gmb: {
    rating: "4.9",
    reviewCount: "480",
    reviewUrl:
      process.env.NEXT_PUBLIC_GMB_REVIEW_URL ||
      "https://maps.google.com/?q=Sudha+Milk+Parlor+Mahatma+Gandhi+Nagar+Chitragupta+Nagar+Patna+Bihar+800026",
    profileUrl:
      "https://maps.google.com/?q=Sudha+Milk+Parlor+Mahatma+Gandhi+Nagar+Chitragupta+Nagar+Patna+Bihar+800026",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Mahatma+Gandhi+Nagar,+Chitragupta+Nagar,+Patna,+Bihar+800026&output=embed",
  },
  social: {
    instagram: "https://www.instagram.com/ddisacademy?avpt=MWR6M3o3c2xpbXZ4Mw==",
    facebook: "https://facebook.com/ddisacademypatna",
    linkedin: "https://linkedin.com/school/ddis-academy-patna",
    youtube: "https://youtube.com/@ddisacademy?si=hSoegUHYQl00Lgm9",
  },
  tracking: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "G-D2GQ5X88PE",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-TTHGZ9TQ",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  patnaAreas: [
    "Chitragupta Nagar",
    "Mahatma Gandhi Nagar",
    "Kankarbagh",
    "Rajendra Nagar",
    "Boring Road",
    "Bailey Road",
    "Patliputra Colony",
    "Danapur",
  ],
  announcement:
    "New Patna Classroom & Live Hybrid Batch at Chitragupta Nagar starts this Monday — Book a Free Demo Class!",
};

export function getWhatsAppUrl(
  message = "Hi DDIS Academy! I want to know more about the AI & Digital Marketing course in Patna."
): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
