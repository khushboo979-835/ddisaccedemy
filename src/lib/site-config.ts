export const siteConfig = {
  name: "DDIS Academy",
  legalName: "DDIS Academy of Digital & AI Excellence",
  tagline: "Best AI & Digital Marketing Institute in Patna",
  description:
    "Join DDIS Academy in Patna for AI-powered Digital Marketing, SEO, Google Ads, Meta Ads & Performance Marketing courses with live projects, internship & 100% placement support.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ddisacademy.com",
  city: "Patna",
  state: "Bihar",
  stateCode: "IN-BR",
  country: "India",
  postalCode: "800001",
  address: {
    street: "3rd Floor, Maa Sharda Complex, Boring Road Crossing",
    locality: "Boring Road",
    city: "Patna",
    state: "Bihar",
    postalCode: "800001",
    country: "IN",
    full: "3rd Floor, Maa Sharda Complex, Boring Road Crossing, Patna, Bihar 800001",
  },
  geo: {
    latitude: "25.6127",
    longitude: "85.1176",
  },
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  email: "admissions@ddisacademy.com",
  supportEmail: "support@ddisacademy.com",
  hours: "Mon - Sat: 9:00 AM - 7:30 PM",
  gmb: {
    rating: "4.9",
    reviewCount: "480",
    reviewUrl: "https://g.page/r/ddis-academy-patna/review",
    profileUrl: "https://maps.google.com/?q=Boring+Road+Crossing+Patna+Bihar+800001",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8104!2d85.1154!3d25.6127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58dce6732867%3A0x4059f39a1ac82f06!2sBoring%20Rd%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  },
  social: {
    instagram: "https://instagram.com/ddisacademypatna",
    facebook: "https://facebook.com/ddisacademypatna",
    linkedin: "https://linkedin.com/school/ddis-academy-patna",
    youtube: "https://youtube.com/@ddisacademypatna",
  },
  tracking: {
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  patnaAreas: [
    "Boring Road",
    "Kankarbagh",
    "Patliputra Colony",
    "Bailey Road",
    "Rajendra Nagar",
    "Phulwari Sharif",
    "Danapur",
    "Kurji",
  ],
  announcement:
    "New Patna Classroom & Live Hybrid Batch starts this Monday — Book a Free AI + Digital Marketing Demo Class!",
};

export function getWhatsAppUrl(
  message = "Hi DDIS Academy! I want to know more about the AI & Digital Marketing course in Patna."
): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
