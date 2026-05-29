"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Brush, Eye, Feather, Palette } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const stages = [
  { label: "Reading your emotion...", icon: Eye },
  { label: "Composing the story...", icon: Feather },
  { label: "Designing miniature scenes...", icon: Brush },
  { label: "Selecting symbolic colors...", icon: Palette },
  { label: "Preparing the exhibition...", icon: BookOpen },
];

export function GenerationProgress({ active }: { active: boolean }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    const interval = window.setInterval(() => {
      setStage((current) => (current + 1) % stages.length);
    }, 1100);

    return () => window.clearInterval(interval);
  }, [active]);

  if (!active) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gold-400/24 bg-ink-950/78 p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-serif text-xl text-gold-100">The agent is painting in words</p>
        <span className="text-xs uppercase tracking-[0.18em] text-cream-300/70">Structured workflow</span>
      </div>
      <div className="space-y-3">
        {stages.map((item, index) => {
          const Icon = item.icon;
          const current = index === stage;
          const done = index < stage;

          return (
            <div key={item.label} className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-md border transition",
                  current || done ? "border-gold-200 bg-gold-300/14 text-gold-100" : "border-gold-400/18 bg-ink-800 text-cream-300/55",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className={cn("text-sm", current ? "text-cream-50" : "text-cream-300/66")}>{item.label}</span>
              {current ? <motion.span layoutId="stage-dot" className="ml-auto h-2 w-2 rounded-full bg-gold-200" /> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
