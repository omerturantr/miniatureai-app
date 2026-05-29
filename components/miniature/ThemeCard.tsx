"use client";

import { motion } from "framer-motion";
import { Feather, Flame, Heart, Landmark } from "lucide-react";
import { themeProfiles } from "@/lib/ai/prompts";
import type { Theme } from "@/types/miniature";
import { cn } from "@/lib/utils/cn";
import { ColorPaletteDisplay } from "@/components/miniature/ColorPaletteDisplay";

const icons = {
  love: Heart,
  death: Flame,
  homeland: Landmark,
} satisfies Record<Theme, typeof Heart>;

export function ThemeCard({
  theme,
  selected = false,
  onSelect,
}: {
  theme: Theme;
  selected?: boolean;
  onSelect?: (theme: Theme) => void;
}) {
  const profile = themeProfiles[theme];
  const Icon = icons[theme];

  return (
    <motion.button
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect?.(theme)}
      className={cn(
        "group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-lg border bg-ink-900/70 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300",
        selected ? "border-gold-200 shadow-[0_0_0_1px_rgba(214,166,70,0.42),0_24px_80px_rgba(214,166,70,0.12)]" : "border-gold-400/24 hover:border-gold-300/60",
      )}
      aria-pressed={selected}
    >
      <div className={cn("miniature-card-art relative h-36 overflow-hidden border-b border-gold-400/20", `miniature-card-${theme}`)}>
        <div className="pattern-grid absolute inset-0 opacity-30" />
        <div className="absolute inset-4 rounded-t-full border border-gold-200/38" />
        <Icon className="absolute left-1/2 top-10 h-11 w-11 -translate-x-1/2 text-gold-100" aria-hidden="true" />
        {selected ? (
          <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-gold-100 bg-gold-100 text-ink-950">
            <Feather className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-gold-100">{profile.label}</h3>
          <p className="mt-2 text-sm leading-6 text-cream-200/78">{profile.description}</p>
        </div>
        <div className="mt-auto space-y-3">
          <ColorPaletteDisplay colors={profile.colors.slice(0, 4)} compact />
          <p className="text-xs uppercase tracking-[0.14em] text-gold-100/70">{profile.keywords.slice(0, 4).join(" / ")}</p>
        </div>
      </div>
    </motion.button>
  );
}
