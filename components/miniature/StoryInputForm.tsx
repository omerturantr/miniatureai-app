"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Clock, Feather, MapPin, ScrollText, UserRound } from "lucide-react";
import { Button, buttonClassName } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GenerationProgress } from "@/components/miniature/GenerationProgress";
import { MoodSelector } from "@/components/miniature/MoodSelector";
import { ThemeCard } from "@/components/miniature/ThemeCard";
import { buildPreferencePrompt, themeProfiles } from "@/lib/ai/prompts";
import { useProjectStore } from "@/lib/storage/local-projects";
import { themes, type GenerationInput, type MiniatureProject, type Theme } from "@/types/miniature";
import { cn } from "@/lib/utils/cn";

function themeFromParam(value: string | null): Theme {
  return themes.includes(value as Theme) ? (value as Theme) : "homeland";
}

export function StoryInputForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialTheme = useMemo(() => themeFromParam(searchParams.get("theme")), [searchParams]);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [idea, setIdea] = useState("");
  const [place, setPlace] = useState("");
  const [character, setCharacter] = useState("");
  const [mood, setMood] = useState("nostalgic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const addProject = useProjectStore((state) => state.addProject);
  const projects = useProjectStore((state) => state.projects);
  const preferencePrompt = useMemo(
    () =>
      buildPreferencePrompt({
        theme,
        idea,
        place,
        character,
        mood,
      }),
    [theme, idea, place, character, mood],
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const input: GenerationInput = {
      theme,
      idea,
      place,
      character,
      mood,
    };

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = (await response.json()) as { project?: MiniatureProject; error?: string };

      if (!response.ok || !payload.project) {
        throw new Error(payload.error || "Generation failed.");
      }

      addProject(payload.project);
      router.push(`/gallery/${payload.project.id}`);
    } catch (generationError) {
      setError(generationError instanceof Error ? generationError.message : "Generation failed.");
    } finally {
      setIsGenerating(false);
    }
  }

  const selectedProfile = themeProfiles[theme];

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr),360px] lg:px-8">
      <section className="min-w-0">
        <div className="mb-7">
          <h1 className="font-serif text-4xl font-semibold text-gold-50 sm:text-6xl">Create a Miniature Story</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-cream-200/76">
            Choose a timeless theme, write a seed, and let the agent assemble the literary and visual exhibition structure.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-4 sm:p-5">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-100/70">Step 1</p>
                <h2 className="font-serif text-3xl text-gold-50">Choose a theme</h2>
              </div>
              <Badge variant={theme}>{selectedProfile.visualMood}</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {themes.map((item) => (
                <ThemeCard key={item} theme={item} selected={theme === item} onSelect={setTheme} />
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-4 sm:p-5">
            <div className="mb-5">
              <p className="text-xs uppercase tracking-[0.18em] text-gold-100/70">Step 2</p>
              <h2 className="font-serif text-3xl text-gold-50">Give the agent a seed</h2>
            </div>
            <div className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-cream-100">Short idea, memory, emotion, or story seed</span>
                <textarea
                  value={idea}
                  onChange={(event) => setIdea(event.target.value)}
                  required
                  minLength={3}
                  rows={6}
                  placeholder="A young traveler returns to Istanbul after many years and remembers the call to prayer near an old mosque."
                  className="min-h-36 resize-y rounded-md border border-gold-400/22 bg-ink-950/70 px-4 py-3 text-sm leading-7 text-cream-50 placeholder:text-cream-300/38 focus:border-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-300/40"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-cream-100">
                    <MapPin className="h-4 w-4 text-gold-100" aria-hidden="true" />
                    Optional setting or place
                  </span>
                  <input
                    value={place}
                    onChange={(event) => setPlace(event.target.value)}
                    placeholder="Istanbul, a courtyard, a family home"
                    className="h-11 rounded-md border border-gold-400/22 bg-ink-950/70 px-3 text-sm text-cream-50 placeholder:text-cream-300/38 focus:border-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-300/40"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-cream-100">
                    <UserRound className="h-4 w-4 text-gold-100" aria-hidden="true" />
                    Optional character name
                  </span>
                  <input
                    value={character}
                    onChange={(event) => setCharacter(event.target.value)}
                    placeholder="Leyla, a traveler, an old musician"
                    className="h-11 rounded-md border border-gold-400/22 bg-ink-950/70 px-3 text-sm text-cream-50 placeholder:text-cream-300/38 focus:border-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-300/40"
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-4 sm:p-5">
            <div className="mb-5">
              <p className="text-xs uppercase tracking-[0.18em] text-gold-100/70">Step 3</p>
              <h2 className="font-serif text-3xl text-gold-50">Select the art mood</h2>
            </div>
            <MoodSelector value={mood} onChange={setMood} />
          </section>

          {error ? (
            <p className="rounded-md border border-burgundy-300/50 bg-burgundy-900/40 p-3 text-sm text-cream-100" role="alert">
              {error}
            </p>
          ) : null}

          <GenerationProgress active={isGenerating} />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" disabled={isGenerating || idea.trim().length < 3}>
              <Feather className="h-4 w-4" aria-hidden="true" />
              {isGenerating ? "Creating exhibition..." : "Generate Miniature Story"}
            </Button>
            <Link href="/examples" className={buttonClassName({ variant: "outline", size: "lg" })}>
              View demo examples
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </form>
      </section>

      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
        <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <BookOpen className="mb-4 h-6 w-6 text-gold-100" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-gold-50">Agent output</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-cream-200/76">
            <li>Story title and poetic narrative</li>
            <li>3 to 5 miniature scenes</li>
            <li>Characters, symbols, palette, and composition</li>
            <li>Image prompts with cultural safety constraints</li>
            <li>Artist statement and exportable metadata</li>
          </ul>
        </section>

        <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <ScrollText className="mb-4 h-6 w-6 text-gold-100" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-gold-50">Preference prompt</h2>
          <p className="mt-4 max-h-72 overflow-auto rounded-md border border-gold-400/14 bg-ink-950/48 p-3 text-xs leading-6 text-cream-200/76">
            {preferencePrompt}
          </p>
        </section>

        <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-gold-100" aria-hidden="true" />
            <h2 className="font-serif text-2xl text-gold-50">Previous creations</h2>
          </div>
          {projects.length > 0 ? (
            <div className="space-y-3">
              {projects.slice(0, 5).map((project) => (
                <Link
                  key={project.id}
                  href={`/gallery/${project.id}`}
                  className={cn(
                    "block rounded-md border border-gold-400/16 bg-ink-950/48 p-3 transition hover:border-gold-300/50",
                  )}
                >
                  <span className="block font-serif text-lg text-gold-50">{project.title}</span>
                  <span className="text-xs uppercase tracking-[0.14em] text-cream-300/55">{themeProfiles[project.theme].label}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-6 text-cream-200/66">Generated projects are saved in this browser for the demo.</p>
          )}
        </section>
      </aside>
    </main>
  );
}
