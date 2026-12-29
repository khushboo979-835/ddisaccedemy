import type { Metadata } from "next";
import { siteConfig } from "./site-config";
import { truncate } from "./utils";

interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

export function createMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage,
  noIndex = false,
  type = "website",
}: SeoOptions): Metadata {
  const cleanTitle = truncate(title, 60);
  const cleanDesc = truncate(description, 155);
  const cleanPath =
    path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const url =
    cleanPath === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${cleanPath}`;
  const defaultOg =
    cleanPath === "/"
      ? `${siteConfig.url}/api/og`
      : `${siteConfig.url}/api/og?title=${encodeURIComponent(cleanTitle)}`;
  const ogImg = ogImage || defaultOg;

  return {
    metadataBase: new URL(siteConfig.url),
    title: cleanTitle,
    description: cleanDesc,
    keywords: [
      "digital marketing course in Patna",
      "AI course in Patna",
      "digital marketing institute in Patna",
      "best digital marketing institute in Patna",
      "digital marketing training in Patna with placement",
      ...keywords,
    ],
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "x-default": url,
      },
    },
    openGraph: {
      title: cleanTitle,
      description: cleanDesc,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: cleanTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description: cleanDesc,
      images: [ogImg],
    },
    icons: {
      icon: [
        { url: "/ddis-icon-32.png?v=2", sizes: "32x32", type: "image/png" },
        { url: "/ddis-icon-192.png?v=2", sizes: "192x192", type: "image/png" },
        { url: "/favicon.ico?v=2", type: "image/x-icon" },
      ],
      shortcut: "/ddis-icon-32.png?v=2",
      apple: [
        { url: "/ddis-apple-icon.png?v=2", sizes: "180x180", type: "image/png" },
      ],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    other: {
      "geo.region": siteConfig.stateCode,
      "geo.placename": siteConfig.city,
      "geo.position": `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
      ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/ddis-logo.jpg`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EducationalOrganization"],
    name: siteConfig.name,
    image: `${siteConfig.url}/api/og?title=${encodeURIComponent(siteConfig.name)}`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: Number(siteConfig.geo.latitude),
      longitude: Number(siteConfig.geo.longitude),
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.gmb.rating,
      reviewCount: siteConfig.gmb.reviewCount,
    },
    areaServed: siteConfig.patnaAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, Patna`,
    })),
  };
}

export function getCourseJsonLd(course: {
  title: string;
  description: string;
  slug: string;
  price: number;
  duration: string;
  mode: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: `${siteConfig.url}/courses/${course.slug}`,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      category: "Paid",
      priceCurrency: "INR",
      price: course.price,
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: course.mode,
      duration: course.duration,
      location: {
        "@type": "Place",
        name: `${siteConfig.name} Campus, Chitragupta Nagar, Patna`,
        address: siteConfig.address.full,
      },
    },
  };
}

export function getFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; href: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function getArticleJsonLd(post: {
  title: string;
  description: string;
  slug: string;
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image:
      post.image ||
      `${siteConfig.url}/api/og?title=${encodeURIComponent(post.title)}`,
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/ddis-logo.jpg`,
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };
}

export function getPersonJsonLd(person: {
  name: string;
  role: string;
  bio: string;
  slug: string;
  type?: "student" | "faculty";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    description: person.bio,
    url: `${siteConfig.url}/${person.type === "faculty" ? "faculty" : "students"}/${person.slug}`,
    worksFor:
      person.type === "faculty"
        ? { "@type": "EducationalOrganization", name: siteConfig.name }
        : undefined,
  };
}
