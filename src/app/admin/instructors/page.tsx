import Image from "next/image";
import { FACULTY_DATA } from "@/data/academy-data";
import { Badge } from "@/components/ui/badge";

export default function AdminInstructorsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Instructors &amp; Faculty</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACULTY_DATA.map((f) => (
          <div key={f.id} className="rounded-[26px] border border-[#D9E5F7] bg-white p-5 soft-shadow">
            <Image src={f.photo} alt={f.name} width={64} height={64} className="h-16 w-16 rounded-2xl object-cover" />
            <h3 className="mt-3 font-bold text-[#0F172A]">{f.name}</h3>
            <p className="text-xs text-[#64748B]">{f.title}</p>
            <Badge className="mt-3" variant="teal">{f.experienceYears}+ Yrs Exp</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
