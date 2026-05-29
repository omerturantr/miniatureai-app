import { MiniatureArtworkPlaceholder } from "@/components/miniature/MiniatureArtworkPlaceholder";
import { ColorPaletteDisplay } from "@/components/miniature/ColorPaletteDisplay";
import { PromptViewer } from "@/components/miniature/PromptViewer";
import type { MiniatureScene, Theme } from "@/types/miniature";

export function SceneCard({
  scene,
  theme,
  index,
}: {
  scene: MiniatureScene;
  theme: Theme;
  index: number;
}) {
  return (
    <article className="grid gap-5 rounded-lg border border-gold-400/22 bg-ink-900/72 p-4 md:grid-cols-[minmax(180px,260px),1fr]">
      <MiniatureArtworkPlaceholder theme={theme} title={scene.title} styleKey={scene.mockArtworkStyle} />
      <div className="min-w-0 space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold-100/70">Scene {index + 1}</p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-gold-50">{scene.title}</h3>
          <p className="mt-3 text-sm leading-7 text-cream-100/78">{scene.description}</p>
        </div>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Setting</dt>
            <dd className="mt-1 text-cream-100/78">{scene.setting}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Tone</dt>
            <dd className="mt-1 text-cream-100/78">{scene.emotionalTone}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Symbols</dt>
            <dd className="mt-1 text-cream-100/78">{scene.symbols.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-cream-300/58">Palette</dt>
            <dd className="mt-2">
              <ColorPaletteDisplay colors={scene.colorPalette} compact />
            </dd>
          </div>
        </dl>

        <p className="rounded-md border border-gold-400/14 bg-ink-950/48 p-3 text-sm leading-7 text-cream-200/76">
          <span className="font-medium text-gold-100">Composition:</span> {scene.composition}
        </p>
        <PromptViewer title="Image generation prompt" prompt={scene.imagePrompt} />
      </div>
    </article>
  );
}
