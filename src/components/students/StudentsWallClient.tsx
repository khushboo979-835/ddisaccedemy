"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { StudentCardData } from "@/types";
import { IdPassCard } from "@/components/cards/IdPassCard";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export function StudentsWallClient({ students }: { students: StudentCardData[] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return students.filter((s) => {
      if (!s.isPublic) return false;
      if (status !== "ALL" && s.placementStatus !== status) return false;
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.courseName.toLowerCase().includes(q) &&
        !s.skills.some((sk) => sk.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [students, search, status]);

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row gap-3 rounded-3xl border border-[#D9E5F7] bg-white p-4 soft-shadow">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <Input
            placeholder="Search student by name, skill (SEO, Meta Ads), or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="sm:w-52"
        >
          <option value="ALL">All Statuses</option>
          <option value="PLACED">Placed</option>
          <option value="INTERNING">Interning</option>
          <option value="OPEN_TO_WORK">Job Ready</option>
        </Select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((student) => (
          <IdPassCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}
