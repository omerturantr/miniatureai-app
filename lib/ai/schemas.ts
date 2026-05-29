import { z } from "zod";
import { moods, themes } from "@/types/miniature";

export const ThemeSchema = z.enum(themes);
export const MoodSchema = z.enum(moods);

export const GenerationInputSchema = z.object({
  theme: ThemeSchema,
  idea: z.string().trim().min(3, "Please enter a story seed."),
  place: z.string().trim().max(120).optional().or(z.literal("")),
  character: z.string().trim().max(80).optional().or(z.literal("")),
  mood: z.string().trim().max(40).optional().or(z.literal("")),
});

export const SceneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  characters: z.array(z.string().min(1)).min(1),
  setting: z.string().min(1),
  symbols: z.array(z.string().min(1)).min(1),
  emotionalTone: z.string().min(1),
  composition: z.string().min(1),
  colorPalette: z.array(z.string().min(1)).min(3),
  imagePrompt: z.string().min(1),
  mockArtworkStyle: z.string().min(1),
});

export const GalleryMetadataSchema = z.object({
  sceneCount: z.number().int().min(3).max(5),
  dominantPalette: z.array(z.string().min(1)).min(3),
  keywords: z.array(z.string().min(1)).min(3),
  estimatedReadingTime: z.string().min(1),
  generationMode: z.enum(["mock", "openai"]),
});

export const AgentProcessStepSchema = z.object({
  label: z.string().min(1),
  detail: z.string().min(1),
});

export const MiniatureProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  theme: ThemeSchema,
  mood: z.string().min(1),
  preferencePrompt: z.string().min(1),
  story: z.string().min(1),
  scenes: z.array(SceneSchema).min(3).max(5),
  artistStatement: z.string().min(1),
  exhibitionText: z.string().min(1),
  createdAt: z.string().min(1),
  sourceInput: GenerationInputSchema,
  aiProcess: z.array(AgentProcessStepSchema).min(4),
  metadata: GalleryMetadataSchema,
});
