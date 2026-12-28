import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

export function CtaBandSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#0057E7] via-[#0047C4] to-[#003899] p-8 sm:p-14 text-white elevated-shadow">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-100">
                Limited Batch Seats • Patna Campus &amp; Live Hybrid
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Ready to Start Your AI &amp; Digital Marketing Career?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-blue-50">
                Attend a free 60-minute demo class with our lead mentors in Chitragupta Nagar,
                Patna or online—and get your personalized career roadmap.{" "}
                <Link href="/" className="font-bold underline underline-offset-4 hover:text-white">
                  Explore DDIS Academy Homepage &rarr;
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/book-demo">
                <Button size="lg" variant="secondary">
                  Book Free Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={siteConfig.phoneHref}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/30 hover:bg-white hover:text-[#0F172A]"
                >
                  <Phone className="h-4 w-4" /> {siteConfig.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
