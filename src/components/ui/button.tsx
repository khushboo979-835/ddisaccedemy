import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#F97316] text-white shadow-[0_10px_25px_-8px_rgba(249,115,22,0.55)] hover:bg-[#C2410C]",
        secondary:
          "bg-[#0F172A] text-white shadow-sm hover:bg-[#1E293B]",
        outline:
          "border border-[#F1E4D6] bg-white text-[#0F172A] hover:bg-[#FFF3E8] hover:border-[#F97316]/40",
        soft:
          "bg-[#FFF3E8] text-[#C2410C] hover:bg-[#FFE5CE]",
        ghost:
          "text-[#0F172A] hover:bg-[#FFF3E8]",
        teal:
          "bg-[#14B8A6] text-white hover:bg-[#0D9488]",
        violet:
          "bg-[#7C3AED] text-white hover:bg-[#6D28D9]",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-13 rounded-2xl px-7 text-base",
        icon: "h-10 w-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
