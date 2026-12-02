"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}

export function Marquee({ children, className, reverse = false }: MarqueeProps) {
  return (
    <div className={cn("relative flex overflow-hidden select-none", className)}>
      <div
        className="flex shrink-0 items-center gap-6 animate-marquee"
        style={{
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
