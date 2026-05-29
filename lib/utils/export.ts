import type { MiniatureProject } from "@/types/miniature";
import { buildPreferencePrompt, themeProfiles } from "@/lib/ai/prompts";

function filenameSafe(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 80);
}

export function formatProjectMarkdown(project: MiniatureProject) {
  const profile = themeProfiles[project.theme];
  const preferencePrompt = project.preferencePrompt || buildPreferencePrompt(project.sourceInput);
  const scenes = project.scenes
    .map(
      (scene, index) => `## Scene ${index + 1}: ${scene.title}

${scene.description}

**Characters:** ${scene.characters.join(", ")}

**Setting:** ${scene.setting}

**Symbols:** ${scene.symbols.join(", ")}

**Emotional tone:** ${scene.emotionalTone}

**Composition:** ${scene.composition}

**Color palette:** ${scene.colorPalette.join(", ")}

**Image prompt:** ${scene.imagePrompt}`,
    )
    .join("\n\n");

  return `# ${project.title}

**Theme:** ${profile.label}

**Mood:** ${project.mood}

**Created:** ${new Date(project.createdAt).toLocaleString("en-US")}

## Preference Prompt

${preferencePrompt}

## Story

${project.story}

${scenes}

## Artist Statement

${project.artistStatement}

## Exhibition Text

${project.exhibitionText}
`;
}

export function collectPrompts(project: MiniatureProject) {
  const preferencePrompt = project.preferencePrompt || buildPreferencePrompt(project.sourceInput);
  const scenePrompts = project.scenes.map((scene, index) => `Scene ${index + 1}: ${scene.title}\n${scene.imagePrompt}`).join("\n\n");

  return `Preference prompt\n${preferencePrompt}\n\n${scenePrompts}`;
}

export async function copyText(value: string) {
  await navigator.clipboard.writeText(value);
}

export function downloadText(value: string, filename: string, type = "text/plain") {
  const blob = new Blob([value], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function downloadProjectJson(project: MiniatureProject) {
  downloadText(JSON.stringify(project, null, 2), `${filenameSafe(project.title)}.json`, "application/json");
}

export function downloadProjectMarkdown(project: MiniatureProject) {
  downloadText(formatProjectMarkdown(project), `${filenameSafe(project.title)}.md`, "text/markdown");
}
