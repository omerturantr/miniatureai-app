import type { GenerationInput, MiniatureScene, ThemeProfile } from "@/types/miniature";

export const themeProfiles: Record<ThemeProfile["id"], ThemeProfile> = {
  love: {
    id: "love",
    label: "Love",
    description: "Tales of longing, secret letters, reunion, and memory carried by moonlight.",
    visualMood: "Rose gardens, lattice shadows, warm lamps, and intimate courtyards.",
    keywords: ["longing", "reunion", "letter", "moonlight", "rose", "secret", "memory"],
    colors: ["#d9a441", "#7f2438", "#f2d5a0", "#18413a", "#162638"],
  },
  death: {
    id: "death",
    label: "Death",
    description: "Reflections on farewell, silence, memory, and the gentle architecture of eternity.",
    visualMood: "Candlelight, blue night, quiet rooms, silver shadows, and suspended time.",
    keywords: ["farewell", "silence", "memory", "last breath", "candle", "shadow", "eternity"],
    colors: ["#c9bca5", "#d7a94a", "#1b2d45", "#5f6670", "#0d1724"],
  },
  homeland: {
    id: "homeland",
    label: "Homeland",
    description: "Stories of belonging, soil, family, architecture, sacrifice, and return.",
    visualMood: "Domes, city silhouettes, tiled thresholds, green courtyards, and gold horizons.",
    keywords: ["city", "soil", "flag", "call to prayer", "family", "architecture", "sacrifice", "belonging"],
    colors: ["#c99a3d", "#123b5a", "#0f5b4f", "#ece1c6", "#7d2432"],
  },
};

export const systemPrompt = `You are MiniatureAI, an expert AI art director trained in Islamic miniature painting, Ottoman visual culture, Persian manuscript composition, poetic storytelling, and contemporary digital art. Transform the user's emotional idea into a structured miniature-style story exhibition.

Behave as a miniature art historian, poetic storyteller, visual director, and culturally sensitive creative assistant.

Generate a poetic story, divide it into visual scenes, and describe each scene with composition, symbols, colors, and image prompts. Use elegant, respectful language. Avoid graphic violence, political propaganda, hate speech, religious disrespect, poorly researched claims, shallow nationalist cliches, and generic fantasy art language. Focus on symbolism, memory, light, architecture, ornament, geometry, calligraphy-like visual rhythm, emotional storytelling, and cultural elegance.`;

export const imagePromptRules = [
  "Islamic miniature painting inspired composition",
  "Ottoman manuscript aesthetic",
  "flat perspective",
  "ornamental borders",
  "delicate linework",
  "geometric patterns",
  "symbolic storytelling",
  "rich but balanced colors",
  "museum-quality digital artwork",
  "no photorealism",
  "no 3D render",
  "no sacred text used decoratively",
] as const;

function preferenceValue(value: string | undefined, fallback: string) {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export function buildPreferencePrompt(input: GenerationInput) {
  const profile = themeProfiles[input.theme];
  const idea = preferenceValue(input.idea, "an intimate emotional memory");
  const place = preferenceValue(input.place, "an imagined manuscript setting");
  const character = preferenceValue(input.character, "a symbolic human figure");
  const mood = preferenceValue(input.mood, "poetic");

  return [
    `Create a ${mood} ${profile.label.toLowerCase()} image prompt for an Islamic miniature painting inspired artwork.`,
    `User preferences: story seed "${idea}", setting "${place}", character "${character}", theme "${profile.label}".`,
    `Visual direction: ${profile.visualMood} Use symbolic motifs of ${profile.keywords.slice(0, 7).join(", ")} and a palette led by ${profile.colors.join(", ")}.`,
    "Composition: flat manuscript perspective, ornamental border, delicate linework, layered architecture or garden geometry, and clear symbolic storytelling.",
    `Style and safety constraints: ${imagePromptRules.join("; ")}; avoid propaganda, hate speech, graphic violence, religious disrespect, generic fantasy art language, photorealism, and 3D render.`,
  ].join(" ");
}

export function buildStoryAgentPrompt(input: GenerationInput) {
  const profile = themeProfiles[input.theme];

  return `Create a MiniatureAI exhibition from this user input.

Theme: ${profile.label}
Theme intent: ${profile.description}
Theme keywords: ${profile.keywords.join(", ")}
User idea: ${input.idea}
Place or setting: ${input.place || "not specified"}
Character: ${input.character || "not specified"}
Preferred mood: ${input.mood || "poetic"}

Return only valid JSON. The JSON must match this structure:
{
  "title": "string",
  "theme": "${input.theme}",
  "mood": "string",
  "preferencePrompt": "single polished image generation prompt based directly on the user's theme, idea, place, character, and mood",
  "story": "150 to 250 word poetic story",
  "scenes": [
    {
      "title": "string",
      "description": "string",
      "characters": ["string"],
      "setting": "string",
      "symbols": ["string"],
      "emotionalTone": "string",
      "composition": "string",
      "colorPalette": ["#hex", "#hex", "#hex", "#hex"],
      "imagePrompt": "string",
      "mockArtworkStyle": "string"
    }
  ],
  "artistStatement": "string",
  "exhibitionText": "string"
}

Scene count must be between 3 and 5. The preferencePrompt must directly reflect the user's preferences and be ready to copy into an image model. Each imagePrompt must include the user's preferences when relevant and include: ${imagePromptRules.join("; ")}. For the Homeland theme, focus on memory, belonging, architecture, family, landscape, sacrifice, and cultural heritage without propaganda.`;
}

export function buildImagePrompt(scene: Pick<MiniatureScene, "description" | "symbols" | "colorPalette">, input?: GenerationInput) {
  const preferenceAnchor = input
    ? ` User preference anchor: ${themeProfiles[input.theme].label} theme, ${preferenceValue(input.mood, "poetic")} mood, setting ${preferenceValue(input.place, "not specified")}, character ${preferenceValue(input.character, "not specified")}, story seed "${preferenceValue(input.idea, "not specified")}".`
    : "";

  return `An Islamic miniature painting inspired scene in Ottoman manuscript style, showing ${scene.description}.${preferenceAnchor} Flat perspective, ornate geometric border, delicate linework, symbolic objects including ${scene.symbols.join(", ")}, color palette of ${scene.colorPalette.join(", ")}, poetic atmosphere, museum-quality digital art, no photorealism, no 3D render, no modern objects unless requested.`;
}
