export const themes = ["love", "death", "homeland"] as const;

export type Theme = (typeof themes)[number];

export const moods = [
  "poetic",
  "melancholic",
  "epic",
  "spiritual",
  "romantic",
  "historical",
  "nostalgic",
] as const;

export type Mood = (typeof moods)[number];

export type GenerationInput = {
  theme: Theme;
  idea: string;
  place?: string;
  character?: string;
  mood?: string;
};

export type MiniatureScene = {
  id: string;
  title: string;
  description: string;
  characters: string[];
  setting: string;
  symbols: string[];
  emotionalTone: string;
  composition: string;
  colorPalette: string[];
  imagePrompt: string;
  mockArtworkStyle: string;
};

export type GalleryMetadata = {
  sceneCount: number;
  dominantPalette: string[];
  keywords: string[];
  estimatedReadingTime: string;
  generationMode: "mock" | "openai";
};

export type AgentProcessStep = {
  label: string;
  detail: string;
};

export type MiniatureProject = {
  id: string;
  title: string;
  theme: Theme;
  mood: string;
  preferencePrompt: string;
  story: string;
  scenes: MiniatureScene[];
  artistStatement: string;
  exhibitionText: string;
  createdAt: string;
  sourceInput: GenerationInput;
  aiProcess: AgentProcessStep[];
  metadata: GalleryMetadata;
};

export type ThemeProfile = {
  id: Theme;
  label: string;
  description: string;
  visualMood: string;
  keywords: string[];
  colors: string[];
};
