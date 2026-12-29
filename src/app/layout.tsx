import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "../styles/globals.css";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { siteConfig } from "@/lib/site-config";
import { createMetadata, getOrganizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = createMetadata({
  title: "DDIS Academy | Best AI & Digital Marketing Course in Patna",
  description: siteConfig.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { gaId, gtmId, metaPixelId } = siteConfig.tracking;

  return (
    <html
      lang="en-IN"
      className={`${jakarta.variable} ${inter.variable} ${space.variable}`}
    >
      <head>
        {gtmId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-screen bg-[#F8FAFF] text-[#0F172A] antialiased">
        <JsonLd data={getOrganizationJsonLd()} />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {metaPixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');`}
          </Script>
        )}

        <SmoothScrollProvider>
          <ScrollProgress />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
