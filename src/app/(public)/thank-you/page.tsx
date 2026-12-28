import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Thank You | DDIS Academy Patna",
  description: "Thank you for contacting DDIS Academy Patna.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 mesh-gradient">
      <div className="max-w-lg rounded-[32px] border border-[#D9E5F7] bg-white p-10 text-center elevated-shadow">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[#16A34A]" />
        <h1 className="mt-4 text-3xl font-extrabold text-[#0F172A]">Thank You!</h1>
        <p className="mt-3 text-sm text-[#475569]">
          Your request has been confirmed. Our Chitragupta Nagar, Patna admissions counsellor
          will reach out shortly.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            <Button variant="teal">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </Button>
          </a>
          <Link href="/courses">
            <Button variant="outline">Browse Courses</Button>
          </Link>
          <Link href="/">
            <Button variant="ghost">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
