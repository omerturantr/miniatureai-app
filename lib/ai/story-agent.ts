import { randomUUID } from "node:crypto";
import type { GenerationInput, MiniatureProject, MiniatureScene } from "@/types/miniature";
import { buildImagePrompt, buildPreferencePrompt, buildStoryAgentPrompt, systemPrompt, themeProfiles } from "@/lib/ai/prompts";
import { generateMockProject } from "@/lib/ai/mock-generator";
import { MiniatureProjectSchema } from "@/lib/ai/schemas";

type RawOpenAIProject = {
  title?: string;
  theme?: string;
  mood?: string;
  preferencePrompt?: string;
  story?: string;
  scenes?: Array<Partial<MiniatureScene>>;
  artistStatement?: string;
  exhibitionText?: string;
};

function normalizeOpenAIProject(raw: RawOpenAIProject, input: GenerationInput): MiniatureProject {
  const profile = themeProfiles[input.theme];
  const scenes = (raw.scenes || []).slice(0, 5).map((scene, index) => {
    const normalized: MiniatureScene = {
      id: scene.id || `scene-${index + 1}-${randomUUID().slice(0, 8)}`,
      title: scene.title || `Scene ${index + 1}`,
      description: scene.description || "A symbolic miniature scene shaped by the user's memory.",
      characters: scene.characters?.length ? scene.characters : [input.character || "unnamed figure"],
      setting: scene.setting || input.place || "an imagined manuscript space",
      symbols: scene.symbols?.length ? scene.symbols : profile.keywords.slice(0, 3),
      emotionalTone: scene.emotionalTone || input.mood || "poetic",
      composition: scene.composition || "Flat perspective with ornamental borders and balanced manuscript geometry.",
      colorPalette: scene.colorPalette?.length ? scene.colorPalette : profile.colors.slice(0, 4),
      imagePrompt: scene.imagePrompt || "",
      mockArtworkStyle: scene.mockArtworkStyle || `${input.theme}-openai-panel-${index + 1}`,
    };

    return {
      ...normalized,
      imagePrompt: normalized.imagePrompt || buildImagePrompt(normalized, input),
    };
  });

  const project: MiniatureProject = {
    id: `miniature-${randomUUID()}`,
    title: raw.title || "Untitled Miniature Story",
    theme: input.theme,
    mood: raw.mood || input.mood || "poetic",
    preferencePrompt: raw.preferencePrompt?.trim() || buildPreferencePrompt(input),
    story: raw.story || "",
    scenes,
    artistStatement: raw.artistStatement || "The work translates an emotional seed into symbolic miniature panels.",
    exhibitionText: raw.exhibitionText || "A digital miniature exhibition generated through a structured AI art direction workflow.",
    createdAt: new Date().toISOString(),
    sourceInput: input,
    aiProcess: [
      { label: "User input", detail: `The user selected ${profile.label} and wrote: "${input.idea}".` },
      { label: "Theme interpretation", detail: `The agent interpreted the seed through ${profile.keywords.join(", ")}.` },
      { label: "Story generation", detail: "The model composed a short poetic story." },
      { label: "Scene breakdown", detail: "The story was divided into miniature-style visual panels." },
      { label: "Prompt generation", detail: "Each scene was converted into image direction with palette, symbolism, and composition guidance." },
      { label: "Exhibition output", detail: "The final result was packaged as a gallery with metadata and exportable prompts." },
    ],
    metadata: {
      sceneCount: scenes.length,
      dominantPalette: Array.from(new Set(scenes.flatMap((scene) => scene.colorPalette))).slice(0, 6),
      keywords: profile.keywords,
      estimatedReadingTime: "2 min",
      generationMode: "openai",
    },
  };

  return MiniatureProjectSchema.parse(project);
}

async function generateWithOpenAI(input: GenerationInput): Promise<MiniatureProject> {
  const { default: OpenAI } = await import("openai");
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const completion = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    temperature: 0.82,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: buildStoryAgentPrompt(input) },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned an empty generation.");
  }

  return normalizeOpenAIProject(JSON.parse(content) as RawOpenAIProject, input);
}

export async function generateMiniatureProject(input: GenerationInput): Promise<MiniatureProject> {
  const shouldUseOpenAI = process.env.AI_PROVIDER === "openai" && Boolean(process.env.OPENAI_API_KEY);

  if (!shouldUseOpenAI) {
    return generateMockProject(input);
  }

  try {
    return await generateWithOpenAI(input);
  } catch (error) {
    console.error("OpenAI generation failed; returning mock project instead.", error);
    return generateMockProject(input);
  }
}
