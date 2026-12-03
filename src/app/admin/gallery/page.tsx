import Image from "next/image";
import { GALLERY_DATA } from "@/data/academy-data";
import { Badge } from "@/components/ui/badge";

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Campus Gallery Manager</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_DATA.map((g) => (
          <div key={g.id} className="overflow-hidden rounded-[26px] border border-[#D9E5F7] bg-white soft-shadow">
            <Image src={g.mediaUrl} alt={g.title} width={600} height={400} className="h-44 w-full object-cover" />
            <div className="p-4 flex items-center justify-between">
              <span className="text-sm font-bold text-[#0F172A]">{g.title}</span>
              <Badge variant="default">{g.category}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
