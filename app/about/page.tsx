import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Brush, FileJson, ShieldCheck } from "lucide-react";
import { IslamicPatternBackground } from "@/components/miniature/IslamicPatternBackground";
import { buttonClassName } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
};

const workflow = [
  ["Interpretation", "The agent reads the selected theme, idea, mood, place, and character as creative constraints."],
  ["Story", "It writes a 150 to 250 word poetic story with symbolic emotional movement."],
  ["Scene direction", "The narrative is split into 3 to 5 visual panels with setting, objects, character notes, and tone."],
  ["Miniature guidance", "Each scene receives flat perspective, ornamental border, linework, geometry, and palette direction."],
  ["Exhibition", "The app assembles story, scene cards, image prompts, artist statement, metadata, and exports."],
];

export default function AboutPage() {
  return (
    <IslamicPatternBackground className="min-h-screen">
      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-8 lg:grid-cols-[0.85fr,1.15fr] lg:items-end">
          <div>
            <h1 className="font-serif text-5xl font-semibold leading-tight text-gold-50 sm:text-7xl">AI as a manuscript collaborator</h1>
            <p className="mt-5 text-base leading-8 text-cream-200/78">
              MiniatureAI is a hackathon-ready experiment in literary generation, visual art direction, cultural sensitivity,
              and digital exhibition design. It treats AI generation as a staged creative process.
            </p>
            <Link href="/create" className={buttonClassName({ variant: "primary", size: "lg", className: "mt-8" })}>
              Start creating
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: BrainCircuit, title: "Structured agent", text: "Input becomes story, scenes, prompts, and metadata." },
              { icon: Brush, title: "Miniature direction", text: "Flat perspective, ornament, border, and symbolic staging." },
              { icon: ShieldCheck, title: "Respectful guardrails", text: "No graphic violence, propaganda, disrespect, or shallow cliches." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5">
                  <Icon className="mb-4 h-7 w-7 text-gold-100" aria-hidden="true" />
                  <h2 className="font-serif text-2xl text-gold-50">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-cream-200/70">{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5 sm:p-7">
            <h2 className="font-serif text-4xl text-gold-50">Workflow</h2>
            <ol className="mt-6 space-y-5">
              {workflow.map(([title, text], index) => (
                <li key={title} className="grid gap-3 sm:grid-cols-[48px,1fr]">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold-300/44 bg-gold-300/12 font-serif text-xl text-gold-50">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-serif text-2xl text-cream-50">{title}</span>
                    <span className="mt-1 block text-sm leading-7 text-cream-200/72">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-gold-400/20 bg-ink-900/70 p-5 sm:p-7">
            <FileJson className="mb-5 h-8 w-8 text-gold-100" aria-hidden="true" />
            <h2 className="font-serif text-4xl text-gold-50">Mock-first and extensible</h2>
            <p className="mt-5 text-base leading-8 text-cream-200/76">
              The application works without external credentials using a local mock generator. If `OPENAI_API_KEY` and
              `AI_PROVIDER=openai` are present, the API route uses the OpenAI SDK, validates the structured response with Zod,
              and falls back gracefully if the provider fails.
            </p>
            <div className="mt-6 rounded-md border border-gold-400/18 bg-ink-950/62 p-4 font-mono text-xs leading-6 text-cream-200/72">
              OPENAI_API_KEY=
              <br />
              AI_PROVIDER=openai
            </div>
          </div>
        </section>
      </main>
    </IslamicPatternBackground>
  );
}
