import { randomUUID } from "node:crypto";
import type { GenerationInput, MiniatureProject, MiniatureScene, Theme } from "@/types/miniature";
import { buildImagePrompt, buildPreferencePrompt, themeProfiles } from "@/lib/ai/prompts";

type SceneSeed = {
  title: string;
  setting: string;
  symbols: string[];
  tone: string;
  composition: string;
  style: string;
};

const sceneLibraries: Record<Theme, SceneSeed[]> = {
  love: [
    {
      title: "The Letter Beneath the Rose",
      setting: "a moonlit courtyard divided by a carved lattice",
      symbols: ["rose", "sealed letter", "moon", "cypress"],
      tone: "tender secrecy",
      composition: "Two figures appear on opposite sides of a lattice wall, linked by a diagonal trail of rose petals.",
      style: "rose-lattice",
    },
    {
      title: "The Courtyard of Waiting",
      setting: "a tiled garden where lamps tremble beside a fountain",
      symbols: ["fountain", "lamp", "night birds", "folded silk"],
      tone: "longing held with grace",
      composition: "A central fountain anchors the scene while balconies stack upward like manuscript margins.",
      style: "courtyard-moon",
    },
    {
      title: "The Unseen Meeting",
      setting: "a garden path where two shadows nearly touch",
      symbols: ["shadow", "pomegranate", "gold thread", "open gate"],
      tone: "quiet anticipation",
      composition: "Parallel garden paths curve toward one gate, using flat perspective and repeating floral borders.",
      style: "garden-gate",
    },
    {
      title: "The Moon Keeps the Secret",
      setting: "a rooftop above sleeping domes and blue hills",
      symbols: ["moon", "ink bowl", "blue dome", "small star"],
      tone: "devotion without possession",
      composition: "A solitary writer is placed low in the frame, with a large moon and patterned sky above.",
      style: "rooftop-letter",
    },
    {
      title: "The Rose Returns",
      setting: "a dawn garden brightening behind patterned screens",
      symbols: ["rose", "morning bird", "unsealed letter", "gold border"],
      tone: "soft reunion",
      composition: "The final panel opens symmetrically, like two manuscript pages meeting at the spine.",
      style: "dawn-rose",
    },
  ],
  death: [
    {
      title: "The Candle That Listened",
      setting: "a quiet room lined with books, cloth, and blue shadow",
      symbols: ["candle", "empty chair", "book", "silver thread"],
      tone: "reverent remembrance",
      composition: "A candle sits at the center while the room bends gently around it in flat architectural planes.",
      style: "candle-room",
    },
    {
      title: "The Last Window of Evening",
      setting: "a chamber where dusk gathers around a small window",
      symbols: ["window", "moth", "folded shawl", "cool star"],
      tone: "grief made quiet",
      composition: "The window becomes the luminous top panel; earthly objects rest below like careful museum artifacts.",
      style: "window-dusk",
    },
    {
      title: "The Garden After Footsteps",
      setting: "a winter garden with a path no longer crossed",
      symbols: ["bare branch", "path", "fallen leaf", "still water"],
      tone: "absence with dignity",
      composition: "A winding path divides the garden into patterned islands of memory.",
      style: "winter-garden",
    },
    {
      title: "The Book of Small Echoes",
      setting: "a desk beneath a dark blue ornamental sky",
      symbols: ["open book", "ink", "pressed flower", "small flame"],
      tone: "memory becoming form",
      composition: "An open book mirrors the whole image, with miniature scenes nested inside its pages.",
      style: "book-echoes",
    },
    {
      title: "The Door Left Bright",
      setting: "a threshold between a dim room and a cream-colored dawn",
      symbols: ["threshold", "lamp", "key", "white cloth"],
      tone: "peaceful release",
      composition: "The door is centered like a mihrab-shaped frame, suggesting passage through light without literalizing it.",
      style: "bright-door",
    },
  ],
  homeland: [
    {
      title: "The Gate of Return",
      setting: "an old city gate facing a road of dust and blue distance",
      symbols: ["gate", "soil", "traveler's bundle", "distant dome"],
      tone: "belonging rediscovered",
      composition: "The traveler stands small before a monumental gate, framed by tile-like borders and layered hills.",
      style: "city-gate",
    },
    {
      title: "The City Beneath the Call",
      setting: "a hillside view of domes, minarets, roofs, and water",
      symbols: ["dome", "call to prayer", "water", "gold horizon"],
      tone: "nostalgia brightened by sound",
      composition: "Sound is visualized as fine gold arcs moving above the city without depicting sacred text.",
      style: "call-city",
    },
    {
      title: "The Table of Names",
      setting: "a family room with woven rugs, tea glasses, and a window toward the street",
      symbols: ["family table", "tea glass", "rug pattern", "old key"],
      tone: "intimate inheritance",
      composition: "A table seen from above becomes a patterned map of memory.",
      style: "family-room",
    },
    {
      title: "The Stone That Remembered Feet",
      setting: "a mosque courtyard and market street after rain",
      symbols: ["wet stone", "arch", "fig tree", "worn threshold"],
      tone: "humble gratitude",
      composition: "Arches repeat across the panel, leading the eye from public architecture to a small human gesture.",
      style: "rain-courtyard",
    },
    {
      title: "The Horizon Folded Home",
      setting: "a terrace where city, water, and countryside meet",
      symbols: ["terrace", "sail", "green tile", "folded map"],
      tone: "restored belonging",
      composition: "The landscape folds upward in stacked miniature planes, ending in a gold-edged horizon.",
      style: "folded-horizon",
    },
  ],
};

const titleOptions: Record<Theme, string[]> = {
  love: [
    "The Rose Behind the Lattice",
    "Letters Under the Moon",
    "The Garden That Kept a Secret",
  ],
  death: [
    "The Candle That Remembered",
    "A Room Made of Silence",
    "The Window Where Evening Stayed",
  ],
  homeland: [
    "The City Beneath the Call to Prayer",
    "The Gate That Knew My Name",
    "A Map Folded Into the Heart",
  ],
};

function hashText(value: string) {
  return Array.from(value).reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 2166136261);
}

function pick<T>(items: T[], seed: number, offset = 0) {
  return items[(seed + offset) % items.length];
}

function clean(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function sentenceCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function buildStory(input: GenerationInput, seed: number, sceneCount: number) {
  const place = clean(input.place, input.theme === "homeland" ? "Istanbul" : "an old courtyard");
  const character = clean(input.character, pick(["the traveler", "the keeper", "a young poet", "the witness"], seed, 2));
  const mood = clean(input.mood, "poetic");
  const idea = input.idea.trim().replace(/[.!?]+$/, "");

  if (input.theme === "love") {
    return `${sentenceCase(character)} carried a private memory: ${idea}. In ${place}, the evening lowered its blue veil, and every carved screen became a border between speech and silence. The beloved was never fully seen; a hand at a window, a shadow near the fountain, a letter folded with impossible care. Yet the distance did not lessen the feeling. It made the feeling precise.

The garden learned their language. Water repeated it softly. Moonlight placed gold on the tiles and made each petal seem like a small witness. In the ${mood} hush, the story unfolded across ${sceneCount} miniature panels: one for longing, one for the secret, one for the almost-meeting, and one for the memory that outlived the night.

By dawn, nothing dramatic had happened. No gate had burst open. No promise had been shouted. But on the lattice, a rose remained, and beside it a letter waited, bright as a hidden sun.`;
  }

  if (input.theme === "death") {
    return `${sentenceCase(character)} returned to ${place} after a quiet change: ${idea}. Nothing there wished to explain loss. The chair kept its shape. The books held their quiet order. A candle burned with the discipline of a small guardian, making the shadows breathe along the wall.

In this ${mood} hour, grief did not become spectacle. It became arrangement: cloth folded on a table, a window left partly open, a pressed flower marking a page that no hand would turn tonight. The story moved through ${sceneCount} miniature scenes, each one choosing symbol over wound, reverence over display, memory over fear.

When the candle shortened, the room did not feel empty. It felt entrusted. The absent one remained not as an image to possess, but as a rhythm in the objects, a tenderness in the air, a silver line drawn between farewell and eternity.`;
  }

  return `${sentenceCase(character)} came back to ${place} with one memory guiding the steps: ${idea}. The city did not announce itself with grandeur. It appeared in thresholds: a stone warmed by many footsteps, a green tile near a fountain, a family voice rising from a window, the call to prayer moving above roofs like a ribbon of gold.

The ${mood} journey became a manuscript of return. Across ${sceneCount} scenes, homeland was not treated as a slogan, but as a set of remembered textures: soil after rain, architecture held in the palm of the eye, bread shared at a table, water reflecting domes and clouds. Belonging arrived slowly, as if the city were reading the traveler back into its margins.

At sunset, the road behind seemed less like exile and more like a border ornament around the page. The traveler stood still, and the old city, patient as ink, wrote the word home without needing to show it.`;
}

function buildScenes(input: GenerationInput, seed: number, sceneCount: number): MiniatureScene[] {
  const profile = themeProfiles[input.theme];
  const library = sceneLibraries[input.theme];
  const place = clean(input.place, input.theme === "homeland" ? "Istanbul" : "an old courtyard");
  const character = clean(input.character, pick(["the traveler", "the keeper", "a young poet", "the witness"], seed, 4));
  const idea = input.idea.trim();

  return Array.from({ length: sceneCount }).map((_, index) => {
    const blueprint = pick(library, seed, index);
    const palette = [
      profile.colors[index % profile.colors.length],
      profile.colors[(index + 1) % profile.colors.length],
      profile.colors[(index + 2) % profile.colors.length],
      profile.colors[(index + 3) % profile.colors.length],
    ];
    const scene: MiniatureScene = {
      id: `scene-${index + 1}-${randomUUID().slice(0, 8)}`,
      title: blueprint.title,
      description: `${character} moves through ${blueprint.setting}, carrying the memory of "${idea}". The scene translates the feeling into ornament, gesture, and carefully placed silence around ${place}.`,
      characters: [character],
      setting: place === "an old courtyard" ? blueprint.setting : `${blueprint.setting} in ${place}`,
      symbols: blueprint.symbols,
      emotionalTone: blueprint.tone,
      composition: blueprint.composition,
      colorPalette: palette,
      imagePrompt: "",
      mockArtworkStyle: `${input.theme}-${blueprint.style}`,
    };

    return {
      ...scene,
      imagePrompt: buildImagePrompt(scene, input),
    };
  });
}

export function generateMockProject(input: GenerationInput): MiniatureProject {
  const seed = hashText(`${input.theme}:${input.idea}:${input.place}:${input.character}:${input.mood}:${Date.now()}`);
  const profile = themeProfiles[input.theme];
  const sceneCount = 3 + (seed % 3);
  const scenes = buildScenes(input, seed, sceneCount);
  const title = pick(titleOptions[input.theme], seed, 1);
  const mood = clean(input.mood, "poetic");

  return {
    id: `miniature-${randomUUID()}`,
    title,
    theme: input.theme,
    mood,
    preferencePrompt: buildPreferencePrompt(input),
    story: buildStory(input, seed, sceneCount),
    scenes,
    artistStatement: `This exhibition treats ${profile.label.toLowerCase()} as a visual manuscript rather than a single illustration. The AI agent reads the user's emotional seed, selects symbolic objects, and arranges them through flat perspective, ornament, and restrained color. The result is a contemporary digital homage to miniature traditions, respectful of cultural memory while remaining openly interpretive.`,
    exhibitionText: `A digital miniature storybook in ${sceneCount} scenes, shaped by ${profile.keywords.slice(0, 4).join(", ")}, and the user's original seed: "${input.idea.trim()}".`,
    createdAt: new Date().toISOString(),
    sourceInput: input,
    aiProcess: [
      {
        label: "User input",
        detail: `Theme ${profile.label}; idea "${input.idea.trim()}"; place ${clean(input.place, "open setting")}; character ${clean(input.character, "unnamed presence")}.`,
      },
      {
        label: "Theme interpretation",
        detail: `The agent mapped the theme to ${profile.keywords.join(", ")} and chose a ${mood} emotional register.`,
      },
      {
        label: "Story generation",
        detail: "A short poetic story was composed around memory, light, architecture, and symbolic action.",
      },
      {
        label: "Scene breakdown",
        detail: `${sceneCount} miniature panels were designed with settings, characters, objects, tone, and composition notes.`,
      },
      {
        label: "Prompt generation",
        detail: "Each panel received an image prompt with miniature composition rules, ornamental borders, flat perspective, and non-photoreal constraints.",
      },
      {
        label: "Exhibition output",
        detail: "The story, scenes, palettes, prompts, and artist statement were assembled into a digital gallery.",
      },
    ],
    metadata: {
      sceneCount,
      dominantPalette: Array.from(new Set(scenes.flatMap((scene) => scene.colorPalette))).slice(0, 6),
      keywords: profile.keywords,
      estimatedReadingTime: "2 min",
      generationMode: "mock",
    },
  };
}
