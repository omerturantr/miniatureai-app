"use client";

import { moods } from "@/types/miniature";
import { cn } from "@/lib/utils/cn";

const moodLabels: Record<(typeof moods)[number], string> = {
  poetic: "Poetic",
  melancholic: "Melancholic",
  epic: "Epic",
  spiritual: "Spiritual",
  romantic: "Romantic",
  historical: "Historical",
  nostalgic: "Nostalgic",
};

export function MoodSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Preferred art mood">
      {moods.map((mood) => {
        const selected = value === mood;

        return (
          <button
            key={mood}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(mood)}
            className={cn(
              "h-10 rounded-md border px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300",
              selected
                ? "border-gold-200 bg-gold-300/16 text-gold-50"
                : "border-gold-400/20 bg-ink-800/52 text-cream-200/80 hover:border-gold-300/50 hover:text-cream-50",
            )}
          >
            {moodLabels[mood]}
          </button>
        );
      })}
    </div>
  );
}
