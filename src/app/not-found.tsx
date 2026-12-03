import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center mesh-gradient">
      <div className="rounded-[32px] border border-[#D9E5F7] bg-white p-10 max-w-lg soft-shadow">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#0057E7]">
          <Compass className="h-8 w-8" />
        </div>
        <p className="font-stat mt-5 text-5xl font-extrabold text-[#0057E7]">404</p>
        <h1 className="mt-2 text-2xl font-extrabold text-[#0F172A]">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          The page you are looking for might have moved. Explore our AI &amp; Digital
          Marketing courses in Patna or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/">
            <Button>
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline">Browse Courses</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
