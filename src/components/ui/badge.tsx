import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#FFF3E8] text-[#C2410C] border border-[#F97316]/20",
        primary: "bg-[#F97316] text-white",
        teal: "bg-[#14B8A6]/12 text-[#0F766E] border border-[#14B8A6]/25",
        violet: "bg-[#7C3AED]/12 text-[#6D28D9] border border-[#7C3AED]/25",
        success: "bg-[#16A34A]/12 text-[#15803D] border border-[#16A34A]/25",
        warning: "bg-[#F59E0B]/15 text-[#B45309] border border-[#F59E0B]/30",
        dark: "bg-[#0F172A] text-white",
        outline: "border border-[#F1E4D6] bg-white text-[#475569]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
