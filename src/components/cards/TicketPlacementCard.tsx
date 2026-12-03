"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Building2, CalendarCheck, MapPin } from "lucide-react";
import { PlacementCardData } from "@/types";

export function TicketPlacementCard({ placement }: { placement: PlacementCardData }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="relative flex flex-col sm:flex-row overflow-hidden rounded-[26px] border border-[#D9E5F7] bg-white soft-shadow"
    >
      {/* Left Stub: Student */}
      <div className="relative flex items-center gap-4 bg-gradient-to-br from-[#EAF2FF] to-[#F8FAFF] p-5 sm:w-[44%] sm:border-r-2 sm:border-dashed sm:border-[#D9E5F7] border-b-2 sm:border-b-0 border-dashed border-[#D9E5F7]">
        {/* Ticket Cutout Notches */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -top-3 -right-3 h-6 w-6 rounded-full bg-[#F8FAFF] border border-[#D9E5F7]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-3 -right-3 h-6 w-6 rounded-full bg-[#F8FAFF] border border-[#D9E5F7]"
        />

        <Image
          src={placement.studentPhoto}
          alt={`${placement.studentName} placed at ${placement.company}`}
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover border-2 border-white shadow-sm"
        />
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#003899]">
            Boarding Pass • {placement.batchYear}
          </p>
          <Link
            href={`/students/${placement.studentSlug}`}
            className="mt-0.5 block truncate text-base font-bold text-[#0F172A] hover:text-[#0057E7]"
          >
            {placement.studentName}
          </Link>
          <p className="truncate text-xs text-[#475569]">{placement.courseName}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
            <MapPin className="h-3 w-3 text-[#0057E7]" /> {placement.city}
          </p>
        </div>
      </div>

      {/* Right Stub: Company + Package + Stamp */}
      <div className="relative flex flex-1 flex-col justify-between p-5">
        {/* Animated PLACED Stamp */}
        <motion.div
          initial={{ scale: 1.7, opacity: 0, rotate: -18 }}
          whileInView={{ scale: 1, opacity: 1, rotate: -10 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, type: "spring", stiffness: 220 }}
          className="pointer-events-none absolute top-3 right-3 rounded-xl border-2 border-[#16A34A] bg-[#16A34A]/10 px-2.5 py-0.5 font-stat text-[11px] font-extrabold tracking-widest text-[#16A34A]"
        >
          PLACED
        </motion.div>

        <div className="pr-20">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            <Building2 className="h-3.5 w-3.5" /> {placement.company}
          </div>
          <h3 className="mt-1 flex items-center gap-1.5 text-base font-bold text-[#0F172A]">
            <Briefcase className="h-4 w-4 text-[#0057E7] shrink-0" />
            {placement.role}
          </h3>
          <p className="text-xs text-[#64748B]">{placement.companySector}</p>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-[#D9E5F7] pt-3">
          <div>
            <p className="text-[10px] font-semibold uppercase text-[#94A3B8]">Package</p>
            <p className="font-stat text-lg font-extrabold text-[#0057E7]">
              {placement.packageLpa}
            </p>
          </div>
          <div className="text-right">
            <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#475569]">
              <CalendarCheck className="h-3.5 w-3.5 text-[#0284C7]" />
              Placed on {placement.placedDate}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
