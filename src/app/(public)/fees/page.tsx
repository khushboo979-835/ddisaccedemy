import Link from "next/link";
import { CheckCircle2, CreditCard } from "lucide-react";
import { getCourses, getPrograms } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { formatCurrency } from "@/lib/utils";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { EliteProgramCard } from "@/components/cards/EliteProgramCard";
import { Button } from "@/components/ui/button";

export const metadata = createMetadata({
  title: "Digital Marketing Course Fees in Patna & EMI | DDIS Academy",
  description:
    "Transparent fee structure and 0% EMI plans for AI & Digital Marketing courses in Patna. Short modules from ₹7,999 and career tracks with placement.",
  path: "/fees",
});

export default async function FeesPage() {
  const [courses, programs] = await Promise.all([getCourses(), getPrograms()]);

  return (
    <div className="bg-[#FFFBF7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Fees & EMI", href: "/fees" }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            100% Transparent Pricing
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
            Course Fees &amp; 0% EMI Plans in Patna
          </h1>
          <p className="mt-3 text-base text-[#475569]">
            Pay in full via UPI/Cards or split into easy monthly installments via
            Razorpay with zero hidden charges.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {programs.map((p) => (
            <EliteProgramCard key={p.slug} program={p} />
          ))}
        </div>

        <div className="mt-12 rounded-[32px] border border-[#F1E4D6] bg-white p-6 sm:p-8 soft-shadow overflow-x-auto">
          <div className="flex items-center gap-2 mb-5">
            <CreditCard className="h-5 w-5 text-[#F97316]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              All Individual Module Fees
            </h2>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#F1E4D6] text-xs uppercase text-[#64748B]">
                <th className="py-3 pr-4">Course</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Fee</th>
                <th className="py-3 pl-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1E4D6]">
              {courses.map((c) => (
                <tr key={c.id}>
                  <td className="py-3.5 pr-4 font-bold text-[#0F172A]">{c.title}</td>
                  <td className="py-3.5 px-4 text-[#475569]">{c.duration}</td>
                  <td className="py-3.5 px-4 text-[#475569]">{c.mode}</td>
                  <td className="py-3.5 px-4 font-stat font-extrabold text-[#F97316]">
                    {formatCurrency(c.discountPrice ?? c.price)}
                  </td>
                  <td className="py-3.5 pl-4">
                    <Link href={`/enroll/${c.slug}`}>
                      <Button size="sm">Enroll</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Merit Scholarships Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> GST Invoice Provided
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
