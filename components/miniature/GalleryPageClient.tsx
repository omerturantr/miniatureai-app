"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, BrainCircuit, GalleryHorizontalEnd } from "lucide-react";
import { buttonClassName } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ExhibitionHeader } from "@/components/miniature/ExhibitionHeader";
import { ExportPanel } from "@/components/miniature/ExportPanel";
import { PromptViewer } from "@/components/miniature/PromptViewer";
import { SceneCard } from "@/components/miniature/SceneCard";
import { examples } from "@/data/examples";
import { buildPreferencePrompt, themeProfiles } from "@/lib/ai/prompts";
import { useProjectStore } from "@/lib/storage/local-projects";

export function GalleryPageClient({ id }: { id: string }) {
  const projects = useProjectStore((state) => state.projects);
  const hasHydrated = useProjectStore((state) => state.hasHydrated);
  const project = projects.find((item) => item.id === id) || examples.find((item) => item.id === id) || null;

  if (!hasHydrated && !project) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-cream-200/72">Opening exhibition...</p>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="mx-auto grid min-h-[60vh] w-full max-w-3xl place-items-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <div>
          <GalleryHorizontalEnd className="mx-auto mb-5 h-10 w-10 text-gold-100" aria-hidden="true" />
          <h1 className="font-serif text-4xl text-gold-50">Exhibition not found</h1>
          <p className="mt-4 text-cream-200/72">This project may belong to another browser session, or the local story was removed.</p>
          <div className="mt-7 flex justify-center gap-3">
            <Link href="/create" className={buttonClassName({ variant: "primary" })}>
              Create new story
            </Link>
            <Link href="/examples" className={buttonClassName({ variant: "outline" })}>
              View examples
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const profile = themeProfiles[project.theme];
  const preferencePrompt = project.preferencePrompt || buildPreferencePrompt(project.sourceInput);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link href="/examples" className={buttonClassName({ variant: "ghost", size: "sm" })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to gallery
        </Link>
        <Link href="/create" className={buttonClassName({ variant: "outline", size: "sm" })}>
          Create another
        </Link>
      </div>

      <ExhibitionHeader project={project} />

      <section className="py-8">
        <PromptViewer title="Preference-based generation prompt" prompt={preferencePrompt} defaultOpen />
      </section>

      <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,0.86fr),minmax(0,1.14fr)]">
        <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <BookOpen className="mb-4 h-6 w-6 text-gold-100" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-gold-50">The Poetic Story</h2>
          <p className="mt-5 whitespace-pre-line text-base leading-8 text-cream-100/80">{project.story}</p>
        </section>

        <section className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <Badge variant={project.theme}>{profile.label} metadata</Badge>
          <h2 className="mt-4 font-serif text-3xl text-gold-50">Final gallery metadata</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Mood</dt>
              <dd className="mt-1 text-cream-100/80">{project.mood}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Generation mode</dt>
              <dd className="mt-1 text-cream-100/80">{project.metadata.generationMode}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Keywords</dt>
              <dd className="mt-1 text-cream-100/80">{project.metadata.keywords.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Reading time</dt>
              <dd className="mt-1 text-cream-100/80">{project.metadata.estimatedReadingTime}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="space-y-5 py-4">
        <div>
          <h2 className="font-serif text-4xl text-gold-50">Miniature scenes</h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-cream-200/72">
            Each scene pairs a visual direction with its prompt, symbolic objects, and palette for later image generation.
          </p>
        </div>
        <div className="space-y-5">
          {project.scenes.map((scene, index) => (
            <SceneCard key={scene.id} scene={scene} theme={project.theme} index={index} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 py-8 lg:grid-cols-[1fr,1fr]">
        <div className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <h2 className="font-serif text-3xl text-gold-50">Artist statement</h2>
          <p className="mt-4 text-base leading-8 text-cream-100/78">{project.artistStatement}</p>
        </div>

        <div className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
          <BrainCircuit className="mb-4 h-6 w-6 text-gold-100" aria-hidden="true" />
          <h2 className="font-serif text-3xl text-gold-50">AI Process</h2>
          <ol className="mt-5 space-y-4">
            {project.aiProcess.map((step, index) => (
              <li key={step.label} className="grid grid-cols-[32px,1fr] gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-gold-300/44 bg-gold-300/12 text-sm text-gold-50">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-medium text-cream-50">{step.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-cream-200/70">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ExportPanel project={project} />
    </main>
  );
}
