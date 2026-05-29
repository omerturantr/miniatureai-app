import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { MiniatureArtworkPlaceholder } from "@/components/miniature/MiniatureArtworkPlaceholder";
import { examples } from "@/data/examples";
import { themeProfiles } from "@/lib/ai/prompts";

export function ExampleGallery() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {examples.map((project) => (
        <article key={project.id} className="rounded-lg border border-gold-400/22 bg-ink-900/72 p-4">
          <MiniatureArtworkPlaceholder theme={project.theme} title={project.title} styleKey={project.scenes[0]?.mockArtworkStyle} />
          <div className="mt-4 space-y-3">
            <Badge variant={project.theme}>{themeProfiles[project.theme].label}</Badge>
            <h2 className="font-serif text-2xl font-semibold text-gold-50">{project.title}</h2>
            <p className="line-clamp-4 text-sm leading-6 text-cream-100/72">{project.exhibitionText}</p>
            <Link href={`/gallery/${project.id}`} className={buttonClassName({ variant: "outline", size: "sm", className: "w-full" })}>
              Open exhibition
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
