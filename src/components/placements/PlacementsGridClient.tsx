"use client";

import { useMemo, useState } from "react";
import type { PlacementCardData } from "@/types";
import { TicketPlacementCard } from "@/components/cards/TicketPlacementCard";
import { Select } from "@/components/ui/select";

export function PlacementsGridClient({
  placements,
}: {
  placements: PlacementCardData[];
}) {
  const [company, setCompany] = useState("ALL");
  const [course, setCourse] = useState("ALL");

  const companies = useMemo(
    () => Array.from(new Set(placements.map((p) => p.company))),
    [placements]
  );
  const courses = useMemo(
    () => Array.from(new Set(placements.map((p) => p.courseName))),
    [placements]
  );

  const filtered = placements.filter((p) => {
    if (company !== "ALL" && p.company !== company) return false;
    if (course !== "ALL" && p.courseName !== course) return false;
    return true;
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3 rounded-3xl border border-[#F1E4D6] bg-white p-4 soft-shadow">
        <Select value={company} onChange={(e) => setCompany(e.target.value)} className="sm:w-56">
          <option value="ALL">All Hiring Companies</option>
          {companies.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Select>
        <Select value={course} onChange={(e) => setCourse(e.target.value)} className="sm:w-64">
          <option value="ALL">All DDIS Programs</option>
          {courses.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Select>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((pl) => (
          <TicketPlacementCard key={pl.id} placement={pl} />
        ))}
      </div>
    </div>
  );
}
