import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0057E7] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#0057E7] text-white shadow-[0_10px_25px_-8px_rgba(0,87,231,0.55)] hover:bg-[#003899]",
        secondary:
          "bg-[#0F172A] text-white shadow-sm hover:bg-[#1E293B]",
        outline:
          "border border-[#D9E5F7] bg-white text-[#0F172A] hover:bg-[#EAF2FF] hover:border-[#0057E7]/40",
        soft:
          "bg-[#EAF2FF] text-[#003899] hover:bg-[#D6E6FF]",
        ghost:
          "text-[#0F172A] hover:bg-[#EAF2FF]",
        teal:
          "bg-[#0284C7] text-white hover:bg-[#0369A1]",
        violet:
          "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]",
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
