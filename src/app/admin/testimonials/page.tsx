import { TESTIMONIALS_DATA } from "@/data/academy-data";
import { Badge } from "@/components/ui/badge";

export default function AdminTestimonialsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Testimonials &amp; Success Stories</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {TESTIMONIALS_DATA.map((t) => (
          <div key={t.id} className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <div className="flex items-center justify-between">
              <p className="font-bold text-[#0F172A]">{t.name}</p>
              <Badge variant="success">Approved • {t.rating}★</Badge>
            </div>
            <p className="mt-2 text-sm text-[#475569]">&ldquo;{t.quote}&rdquo;</p>
          </div>
        ))}
      </div>
    </div>
  );
}
