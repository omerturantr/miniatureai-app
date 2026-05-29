import { Flame, Heart, Landmark, Moon, Sparkles } from "lucide-react";
import type { Theme } from "@/types/miniature";
import { cn } from "@/lib/utils/cn";

const iconMap = {
  love: Heart,
  death: Flame,
  homeland: Landmark,
} satisfies Record<Theme, typeof Heart>;

export function MiniatureArtworkPlaceholder({
  theme,
  title,
  styleKey,
  className,
}: {
  theme: Theme;
  title: string;
  styleKey?: string;
  className?: string;
}) {
  const Icon = iconMap[theme];

  return (
    <div
      role="img"
      aria-label={`Miniature artwork placeholder for ${title}`}
      className={cn(
        "miniature-art relative isolate aspect-[4/5] overflow-hidden rounded-md border border-gold-300/50 bg-ink-900 shadow-inner",
        `miniature-art-${theme}`,
        className,
      )}
      data-style={styleKey}
    >
      <div className="absolute inset-2 rounded-sm border border-gold-300/34" />
      <div className="absolute inset-x-5 top-5 h-24 rounded-full bg-gold-300/16 blur-2xl" />
      <div className="absolute left-1/2 top-7 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full border border-gold-200/35 bg-ink-950/48 text-gold-100">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </div>
      <div className="absolute bottom-8 left-5 right-5 h-24 rounded-t-full border border-gold-300/28 bg-ink-950/38" />
      <div className="absolute bottom-14 left-1/2 h-20 w-20 -translate-x-1/2 rounded-t-full border border-gold-200/45 bg-cream-100/10" />
      <div className="absolute bottom-9 left-8 h-16 w-7 rounded-t-full border border-gold-200/36 bg-emerald-900/40" />
      <div className="absolute bottom-9 right-8 h-16 w-7 rounded-t-full border border-gold-200/36 bg-burgundy-900/44" />
      <div className="absolute left-0 top-1/3 h-px w-full bg-gradient-to-r from-transparent via-gold-300/24 to-transparent" />
      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-gold-100/70">
        <Moon className="h-4 w-4" aria-hidden="true" />
        <Sparkles className="h-4 w-4" aria-hidden="true" />
      </div>
    </div>
  );
}
