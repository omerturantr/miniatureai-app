import { cn } from "@/lib/utils/cn";

export function ColorPaletteDisplay({
  colors,
  compact = false,
}: {
  colors: string[];
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", compact && "gap-1.5")} aria-label={`Color palette ${colors.join(", ")}`}>
      {colors.map((color) => (
        <span
          key={color}
          className={cn(
            "inline-flex rounded-full border border-cream-100/60 shadow-[0_0_0_2px_rgba(0,0,0,0.16)]",
            compact ? "h-5 w-5" : "h-8 w-8",
          )}
          style={{ backgroundColor: color }}
          title={color}
        />
      ))}
    </div>
  );
}
