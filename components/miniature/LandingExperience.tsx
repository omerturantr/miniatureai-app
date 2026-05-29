"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Brush, GalleryHorizontalEnd, Layers, Palette, ScrollText } from "lucide-react";
import { buttonClassName } from "@/components/ui/Button";
import { ThemeCard } from "@/components/miniature/ThemeCard";
import { IslamicPatternBackground } from "@/components/miniature/IslamicPatternBackground";
import { themes, type Theme } from "@/types/miniature";
import { useState } from "react";

const processSteps = [
  { icon: Palette, title: "Choose a theme", text: "Love, Death, or Homeland sets the emotional palette." },
  { icon: ScrollText, title: "Write your idea", text: "A sentence, memory, place, person, or story seed is enough." },
  { icon: BookOpen, title: "AI writes the story", text: "The agent composes a short poetic narrative." },
  { icon: Layers, title: "Scenes are designed", text: "The story becomes miniature-style visual panels." },
  { icon: GalleryHorizontalEnd, title: "View the exhibition", text: "Export the story, prompts, and structured JSON." },
];

export function LandingExperience() {
  const [selectedTheme, setSelectedTheme] = useState<Theme>("homeland");

  return (
    <IslamicPatternBackground className="min-h-screen">
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-66px)] w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.02fr,0.98fr] lg:px-8 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <h1 className="font-serif text-5xl font-semibold leading-[0.96] text-gold-50 sm:text-7xl lg:text-8xl">
              MiniatureAI
            </h1>
            <p className="mt-5 max-w-2xl font-serif text-2xl leading-tight text-cream-100 sm:text-3xl">
              AI-Painted Stories of Love, Death, and Homeland
            </p>
            <p className="mt-7 max-w-2xl text-base leading-8 text-cream-200/78 sm:text-lg">
              Transform an emotional seed into a poetic digital manuscript. The agent writes a story, divides it into visual scenes,
              directs miniature-style compositions, and prepares a gallery-ready exhibition.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/create?theme=${selectedTheme}`} className={buttonClassName({ variant: "primary", size: "lg" })}>
                Create a Miniature Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/examples" className={buttonClassName({ variant: "outline", size: "lg" })}>
                View examples
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="grid content-center gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {themes.map((theme) => (
                <ThemeCard key={theme} theme={theme} selected={selectedTheme === theme} onSelect={setSelectedTheme} />
              ))}
            </div>
          </motion.div>
        </section>

        <section className="border-y border-gold-400/16 bg-ink-950/62">
          <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-5 lg:px-8">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="border-l border-gold-400/20 pl-4">
                  <Icon className="mb-3 h-6 w-6 text-gold-100" aria-hidden="true" />
                  <h2 className="font-serif text-xl text-gold-50">{step.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-cream-200/68">{step.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr,1.2fr] lg:px-8">
          <div>
            <Brush className="mb-4 h-8 w-8 text-gold-100" aria-hidden="true" />
            <h2 className="font-serif text-4xl text-gold-50">A structured AI art direction workflow</h2>
          </div>
          <p className="text-base leading-8 text-cream-200/76">
            MiniatureAI is built to show collaboration, not one-click randomness. Each project is returned as structured data:
            title, story, scene breakdown, character notes, symbolic objects, composition guidance, color palette, image prompts,
            artist statement, exhibition text, and exportable metadata.
          </p>
        </section>
      </main>
    </IslamicPatternBackground>
  );
}
