import { Calendar, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ColorPaletteDisplay } from "@/components/miniature/ColorPaletteDisplay";
import { themeProfiles } from "@/lib/ai/prompts";
import type { MiniatureProject } from "@/types/miniature";

export function ExhibitionHeader({ project }: { project: MiniatureProject }) {
  const profile = themeProfiles[project.theme];

  return (
    <section className="border-b border-gold-400/18 pb-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-4xl">
          <Badge variant={project.theme}>{profile.label}</Badge>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-gold-50 sm:text-6xl">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-cream-100/78">{project.exhibitionText}</p>
        </div>
        <div className="space-y-3 rounded-lg border border-gold-400/20 bg-ink-950/58 p-4">
          <div className="flex items-center gap-2 text-sm text-cream-200/78">
            <Calendar className="h-4 w-4 text-gold-100" aria-hidden="true" />
            {new Date(project.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div className="flex items-center gap-2 text-sm text-cream-200/78">
            <Layers className="h-4 w-4 text-gold-100" aria-hidden="true" />
            {project.metadata.sceneCount} scenes
          </div>
          <ColorPaletteDisplay colors={project.metadata.dominantPalette} compact />
        </div>
      </div>
    </section>
  );
}
