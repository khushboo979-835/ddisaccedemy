import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { getBreadcrumbJsonLd } from "@/lib/seo";

interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const fullItems = [{ name: "Home", href: "/" }, ...items];

  return (
    <>
      <JsonLd data={getBreadcrumbJsonLd(fullItems)} />
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#475569]">
        {fullItems.map((item, idx) => {
          const isLast = idx === fullItems.length - 1;
          return (
            <span key={`${idx}-${item.href}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />}
              {isLast ? (
                <span className="text-[#0F172A] font-semibold">{item.name}</span>
              ) : (
                <Link
                  href={item.href}
                  aria-label={idx === 0 ? "DDIS Academy Home" : undefined}
                  className="inline-flex items-center gap-1 hover:text-[#0057E7] transition-colors"
                >
                  {idx === 0 && <Home className="h-3.5 w-3.5" />}
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
