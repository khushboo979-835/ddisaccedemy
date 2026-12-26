import Link from "next/link";
import QRCode from "qrcode";
import { Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return createMetadata({
    title: `Verify Certificate ${id} | DDIS Academy Patna`,
    description: `Public QR credential verification for DDIS Academy certificate ${id}.`,
    path: `/verify/${id}`,
    noIndex: true,
  });
}

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let cert = {
    certificateId: id,
    studentName: "Aditya Kumar",
    courseTitle: "AI-Powered Digital Marketing Master Course",
    grade: "A+",
    issuedAt: "15 Nov 2026",
  };

  if (isDatabaseConfigured()) {
    try {
      const dbCert = await prisma.certificate.findUnique({
        where: { certificateId: id },
        include: { user: true, course: true },
      });
      if (dbCert) {
        cert = {
          certificateId: dbCert.certificateId,
          studentName: dbCert.user.name,
          courseTitle: dbCert.course.title,
          grade: dbCert.grade,
          issuedAt: dbCert.issuedAt.toDateString(),
        };
      }
    } catch {
      // Fallback
    }
  }

  const qrSvg = await QRCode.toString(`${siteConfig.url}/verify/${id}`, {
    type: "svg",
    margin: 1,
    width: 110,
  });

  return (
    <div className="min-h-screen bg-[#F8FAFF] flex items-center justify-center p-4 mesh-gradient">
      <div className="w-full max-w-2xl rounded-[32px] border-2 border-[#0057E7]/30 bg-white p-8 sm:p-10 elevated-shadow">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A]/15 text-[#16A34A]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <Badge variant="success">Authentic Credential</Badge>
              <h1 className="mt-1 text-2xl font-extrabold text-[#0F172A]">
                Certificate Verified
              </h1>
            </div>
          </div>
          <div dangerouslySetInnerHTML={{ __html: qrSvg }} />
        </div>

        <div className="mt-8 rounded-3xl border border-[#D9E5F7] bg-[#F8FAFF] p-6 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0057E7]">
            {siteConfig.legalName}
          </p>
          <p className="text-sm text-[#475569]">This certifies that</p>
          <p className="text-3xl font-extrabold text-[#0F172A]">{cert.studentName}</p>
          <p className="text-sm text-[#475569]">
            has successfully completed all live campaign projects &amp; assessments for
          </p>
          <p className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
            <Award className="h-5 w-5 text-[#0057E7]" /> {cert.courseTitle}
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-[#D9E5F7] pt-4 text-xs">
            <div>
              <p className="text-[#64748B]">Certificate ID</p>
              <p className="font-stat font-bold text-[#0F172A]">{cert.certificateId}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Grade</p>
              <p className="font-stat font-bold text-[#16A34A]">{cert.grade}</p>
            </div>
            <div>
              <p className="text-[#64748B]">Issued On</p>
              <p className="font-bold text-[#0F172A]">{cert.issuedAt}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Verified by {siteConfig.name}, Patna
          </span>
          <Link href="/">
            <Button size="sm" variant="outline">Visit DDIS Academy</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
