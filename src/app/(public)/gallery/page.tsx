import Image from "next/image";
import { getGallery } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Badge } from "@/components/ui/badge";

export const metadata = createMetadata({
  title: "Campus Gallery & Events | DDIS Academy Patna",
  description:
    "Photos from DDIS Academy's Chitragupta Nagar Patna classrooms, live ad workshops, hackathons, and student placement drives.",
  path: "/gallery",
});

export default function GalleryPage() {
  const items = getGallery();

  return (
    <div className="bg-[#F8FAFF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Gallery", href: "/gallery" }]} />
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
          Life at DDIS Academy Patna
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#475569]">
          Inside our smart classrooms, live marketing hackathons, and placement drives.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-[28px] border border-[#D9E5F7] bg-white soft-shadow"
            >
              <div className="overflow-hidden">
                <Image
                  src={item.mediaUrl}
                  alt={item.title}
                  width={800}
                  height={600}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-[#0F172A]">{item.title}</h2>
                <Badge variant="default">{item.category}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
