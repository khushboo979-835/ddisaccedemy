"use client";

import Link from "next/link";
import Image from "next/image";
import { Award, CheckCircle2, ExternalLink, QrCode, RotateCw } from "lucide-react";
import { StudentCardData } from "@/types";
import { Badge } from "@/components/ui/badge";

export function IdPassCard({ student }: { student: StudentCardData }) {
  const statusBadge =
    student.placementStatus === "PLACED"
      ? { label: "Placed", variant: "success" as const }
      : student.placementStatus === "INTERNING"
      ? { label: "Interning", variant: "teal" as const }
      : { label: "Job Ready", variant: "default" as const };

  return (
    <div className="group perspective-1000 h-[420px] w-full">
      <div className="relative h-full w-full preserve-3d transition-transform duration-700 group-hover:rotate-y-180">
        {/* Front Side: Lanyard ID Pass */}
        <div className="absolute inset-0 backface-hidden flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#D9E5F7] bg-white p-5 soft-shadow">
          {/* Lanyard hole-punch notch */}
          <div className="flex flex-col items-center">
            <div className="mb-3 h-3 w-14 rounded-full bg-[#EAF2FF] border border-[#D9E5F7] shadow-inner" />
            <div className="flex w-full items-center justify-between">
              <span className="font-stat text-[11px] font-bold tracking-wider text-[#0057E7]">
                DDIS PASS
              </span>
              <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
            </div>
          </div>

          {/* Circular Cut-out Photo */}
          <div className="my-2 flex flex-col items-center text-center">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#EAF2FF] shadow-md ring-2 ring-[#0057E7]/30">
              <Image
                src={student.photo}
                alt={`${student.name} - DDIS Academy student`}
                width={96}
                height={96}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-3 text-lg font-bold text-[#0F172A]">{student.name}</h3>
            <p className="text-xs font-medium text-[#475569]">{student.courseName}</p>
            {student.company && (
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#16A34A]">
                <CheckCircle2 className="h-3.5 w-3.5" /> {student.role} @ {student.company}
              </p>
            )}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap justify-center gap-1.5">
            {student.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-[#F8FAFF] border border-[#D9E5F7] px-2 py-0.5 text-[11px] font-medium text-[#0F172A]"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Bottom Barcode & QR Strip */}
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#0F172A] px-3.5 py-2.5 text-white">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400">Batch ID</p>
              <p className="font-stat text-xs font-bold">{student.batchCode}</p>
              {/* Decorative barcode strip */}
              <div className="mt-1 flex h-2.5 items-end gap-[2px]">
                {[3, 1, 2, 4, 1, 2, 3, 1, 2, 1, 3, 2, 4, 1].map((w, idx) => (
                  <span
                    key={idx}
                    className="block h-full bg-white/85"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-white/10 p-1.5">
              <QrCode className="h-6 w-6 text-[#0057E7]" />
            </div>
          </div>

          <div className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-medium text-[#94A3B8]">
            <RotateCw className="h-3 w-3" /> Hover to flip for projects
          </div>
        </div>

        {/* Back Side: Projects & Certificates */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#0057E7]/30 bg-gradient-to-br from-[#F8FAFF] to-[#EAF2FF] p-6 soft-shadow">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-stat text-xs font-bold uppercase tracking-wider text-[#003899]">
                Verified Portfolio
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#0F172A] border border-[#D9E5F7]">
                <Award className="h-3.5 w-3.5 text-[#0057E7]" />
                {student.certificatesCount} Certs
              </span>
            </div>

            <h4 className="mt-3 text-base font-bold text-[#0F172A]">
              Live Projects by {student.name.split(" ")[0]}
            </h4>
            <p className="mt-1 text-xs text-[#475569] line-clamp-2">{student.bio}</p>

            <div className="mt-4 space-y-2.5">
              {student.projects.slice(0, 3).map((proj, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#D9E5F7] bg-white p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#0F172A]">{proj.title}</p>
                    {proj.metric && (
                      <span className="font-stat text-[11px] font-bold text-[#0284C7]">
                        {proj.metric}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#475569] line-clamp-2">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={`/students/${student.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0057E7] transition-colors"
          >
            View Public ID Profile <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
