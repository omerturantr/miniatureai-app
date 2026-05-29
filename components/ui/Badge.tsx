import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

const variants = {
  love: "border-burgundy-300/60 bg-burgundy-800/70 text-rose-100",
  death: "border-silver-300/40 bg-blue-950/70 text-silver-100",
  homeland: "border-emerald-300/50 bg-emerald-900/70 text-emerald-50",
  neutral: "border-gold-300/40 bg-gold-400/10 text-gold-100",
};

export function Badge({
  className,
  variant = "neutral",
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2.5 py-1 text-xs font-medium uppercase tracking-[0.16em]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
