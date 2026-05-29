import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg" | "icon";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-gold-400/70 bg-emerald-900/80 text-cream-100 shadow-[0_0_28px_rgba(214,166,70,0.16)] hover:bg-emerald-800 focus-visible:ring-gold-300",
  secondary:
    "border-burgundy-400/60 bg-burgundy-900/55 text-cream-100 hover:bg-burgundy-800/70 focus-visible:ring-burgundy-300",
  outline:
    "border-gold-400/45 bg-ink-800/45 text-cream-100 hover:border-gold-300 hover:bg-ink-700/70 focus-visible:ring-gold-300",
  ghost:
    "border-transparent bg-transparent text-cream-200 hover:bg-cream-100/10 hover:text-cream-50 focus-visible:ring-gold-300",
  danger:
    "border-burgundy-300/70 bg-burgundy-800/80 text-cream-100 hover:bg-burgundy-700 focus-visible:ring-burgundy-200",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-xs",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-5 text-sm",
  icon: "h-10 w-10 p-0",
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border font-medium leading-none transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:pointer-events-none disabled:opacity-55",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return <button type={type} className={buttonClassName({ variant, size, className })} {...props} />;
}
