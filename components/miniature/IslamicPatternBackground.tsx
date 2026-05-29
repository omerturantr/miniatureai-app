import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export function IslamicPatternBackground({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative overflow-hidden", className)} {...props}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(214,166,70,0.13),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(15,91,79,0.18),transparent_28%),linear-gradient(180deg,rgba(5,10,18,0.2),rgba(5,10,18,0.94))]" />
      <div className="pattern-grid pointer-events-none absolute inset-0 opacity-[0.16]" />
      <div className="pointer-events-none absolute inset-x-4 top-4 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
      <div className="relative">{children}</div>
    </div>
  );
}
