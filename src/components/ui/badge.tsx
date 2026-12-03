import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#EAF2FF] text-[#003899] border border-[#0057E7]/20",
        primary: "bg-[#0057E7] text-white",
        teal: "bg-[#0284C7]/12 text-[#0369A1] border border-[#0284C7]/25",
        violet: "bg-[#1D4ED8]/12 text-[#1E40AF] border border-[#1D4ED8]/25",
        success: "bg-[#16A34A]/12 text-[#15803D] border border-[#16A34A]/25",
        warning: "bg-[#F59E0B]/15 text-[#B45309] border border-[#F59E0B]/30",
        dark: "bg-[#0F172A] text-white",
        outline: "border border-[#D9E5F7] bg-white text-[#475569]",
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
