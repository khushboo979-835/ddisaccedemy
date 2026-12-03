"use client";

import { useState } from "react";
import { CheckCircle2, Plus } from "lucide-react";
import { PLACEMENTS_DATA } from "@/data/academy-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminPlacementsPage() {
  const [items, setItems] = useState(PLACEMENTS_DATA);
  const [studentName, setStudentName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [pkg, setPkg] = useState("");

  const addPlacement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !company) return;
    setItems((p) => [
      {
        id: `p-${Date.now()}`,
        studentName,
        studentSlug: "aditya-kumar-patna",
        studentPhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=300&fit=crop",
        company,
        companySector: "Digital Growth",
        role: role || "Digital Marketing Executive",
        packageLpa: pkg || "₹5.0 LPA",
        placedDate: "Today",
        courseName: "Elite Career Program",
        batchYear: 2026,
        city: "Patna",
      },
      ...p,
    ]);
    setStudentName("");
    setCompany("");
    setRole("");
    setPkg("");
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Placements &amp; Boarding Pass Manager</h2>

      <form
        onSubmit={addPlacement}
        className="grid gap-3 md:grid-cols-5 rounded-[28px] border border-[#D9E5F7] bg-white p-5 soft-shadow"
      >
        <Input required placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
        <Input required placeholder="Company (e.g. Nykaa)" value={company} onChange={(e) => setCompany(e.target.value)} />
        <Input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
        <Input placeholder="Package (e.g. ₹5.5 LPA)" value={pkg} onChange={(e) => setPkg(e.target.value)} />
        <Button type="submit">
          <Plus className="h-4 w-4" /> Mark as Placed
        </Button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((pl) => (
          <div key={pl.id} className="flex items-center justify-between rounded-2xl border border-[#D9E5F7] bg-white p-4 soft-shadow">
            <div>
              <p className="font-bold text-[#0F172A]">{pl.studentName}</p>
              <p className="text-xs text-[#475569]">{pl.role} @ {pl.company}</p>
            </div>
            <div className="text-right">
              <p className="font-stat font-bold text-[#0057E7]">{pl.packageLpa}</p>
              <p className="inline-flex items-center gap-1 text-[11px] text-[#16A34A]">
                <CheckCircle2 className="h-3 w-3" /> {pl.placedDate}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
