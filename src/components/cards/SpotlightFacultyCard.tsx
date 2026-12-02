"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Briefcase, Users } from "lucide-react";
import { FacultyCardData } from "@/types";
import { Badge } from "@/components/ui/badge";

export function SpotlightFacultyCard({ faculty }: { faculty: FacultyCardData }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative overflow-hidden rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow transition-all duration-300 hover:-translate-y-1.5"
    >
      {/* Cursor-following radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(249, 115, 22, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start gap-4">
          <Image
            src={faculty.photo}
            alt={`${faculty.name} - ${faculty.title} at DDIS Academy`}
            width={80}
            height={80}
            className="h-20 w-20 rounded-2xl object-cover border-2 border-[#FFF3E8] shadow-sm"
          />
          <div className="min-w-0 flex-1">
            <Badge variant="default">{faculty.experienceYears}+ Yrs Exp</Badge>
            <Link href={`/faculty/${faculty.slug}`}>
              <h3 className="mt-2 text-lg font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">
                {faculty.name}
              </h3>
            </Link>
            <p className="text-xs font-medium text-[#475569]">{faculty.title}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-[#475569] line-clamp-2">{faculty.bio}</p>

        {/* Specialties */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {faculty.specialties.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-lg bg-[#FFFBF7] border border-[#F1E4D6] px-2.5 py-1 text-[11px] font-medium text-[#0F172A]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Experience Timeline revealed smoothly on hover */}
        <div className="mt-4 rounded-2xl bg-[#FFFBF7] border border-[#F1E4D6] p-3.5 transition-all duration-300 group-hover:bg-[#FFF3E8]/60">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C]">
            Career Timeline
          </p>
          <ul className="mt-2 space-y-1.5">
            {faculty.timeline.slice(0, 2).map((step, idx) => (
              <li key={idx} className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F172A] truncate">{step.role}</span>
                <span className="shrink-0 text-[11px] text-[#64748B] ml-2">
                  {step.org}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#14B8A6]" />
            {faculty.studentsMentored.toLocaleString("en-IN")}+ Mentored
          </span>
          <Link
            href={`/faculty/${faculty.slug}`}
            className="inline-flex items-center gap-1 text-[#F97316] hover:underline"
          >
            <Briefcase className="h-3.5 w-3.5" /> Full Profile
          </Link>
        </div>
      </div>
    </article>
  );
}
